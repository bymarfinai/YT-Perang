"""Pemakaian token semua sesi cloud di repo YT-Perang.

Skrip ini tidak bisa memanggil alat MCP. Yang memanggil Claude (atau agen bantunya);
skrip membaca hasilnya langsung dari log sesi, jadi tidak ada angka yang disalin tangan.
Selama data belum lengkap, keluarannya daftar panggilan berikutnya. Kalau lengkap: tabel.
"""
import json, os, re, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

from hitung_token import WIB, usd

REPO = "yt-perang"
BUKAN_PERANG = {"bola", "kisah-nabi"}        # tag sesi yang jalan di repo ini tapi bukan konten perang
MENIT = int(os.environ.get("TOKEN_PERANG_MENIT", "30"))   # data lebih tua dari ini diambil ulang
MAKS_HALAMAN, MAKS_PANGGILAN = 4, 10
ALAT = "mcp__claude-code-remote__"
KUNCI = ("inputTokens", "outputTokens", "cacheReadInputTokens", "cacheCreationInputTokens")
KUNCI_RINGKAS = ("input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens")


def berkas_log():
    sid = os.environ.get("CLAUDE_CODE_SESSION_ID") or os.environ.get("CLAUDE_SESSION_ID")
    if not sid:
        sys.exit("GAGAL: ID sesi tidak ketemu. Mode perang hanya jalan di dalam sesi Claude Code.")
    akar = Path(os.environ.get("CLAUDE_CONFIG_DIR") or Path.home() / ".claude") / "projects"
    return [*akar.glob(f"*/{sid}.jsonl"), *akar.glob(f"*/{sid}/subagents/**/*.jsonl")]


def hasil_alat():
    """(waktu, nama alat, masukan, isi 'ccr' atau None kalau galat), urut waktu."""
    sejak = datetime.now(timezone.utc) - timedelta(minutes=MENIT)
    hasil = []
    for berkas in berkas_log():
        panggilan = {}
        with open(berkas, encoding="utf-8", errors="replace") as f:
            for baris in f:
                if ALAT not in baris and '"tool_result"' not in baris:
                    continue
                try:
                    o = json.loads(baris)
                    waktu = datetime.fromisoformat(o["timestamp"].replace("Z", "+00:00"))
                except (ValueError, KeyError, TypeError):
                    continue
                isi = (o.get("message") or {}).get("content")
                for b in isi if isinstance(isi, list) else []:
                    if b.get("type") == "tool_use" and b.get("name", "").startswith(ALAT):
                        panggilan[b["id"]] = (b["name"][len(ALAT):], b.get("input") or {})
                    elif b.get("type") == "tool_result" and b.get("tool_use_id") in panggilan and waktu >= sejak:
                        c = b.get("content")
                        teks = c if isinstance(c, str) else "".join(x.get("text", "") for x in c or [])
                        awal = teks.find('{"ccr"')
                        try:
                            data = json.JSONDecoder().raw_decode(teks, awal)[0]["ccr"] if awal >= 0 else None
                        except ValueError:
                            data = None
                        hasil.append((waktu, *panggilan[b["tool_use_id"]], data))
    return sorted(hasil, key=lambda x: x[0])


def dari_ringkasan(info):
    u = (info.get("external_metadata") or {}).get("usage") or {}
    return (u["cost_usd"], sum(u.get(k, 0) for k in KUNCI_RINGKAS), u.get("cache_read_tokens", 0)) \
        if u.get("cost_usd") else None


def dari_kejadian(data):
    """Kejadian 'result' terbaru; angkanya sudah kumulatif, jadi tidak dijumlah."""
    for e in sorted(data.get("data") or [], key=lambda e: e.get("created_at", ""), reverse=True):
        r = (e.get("result") or {}).get("internal_anthropic_catchall") or {}
        if r.get("total_cost_usd"):
            model = (r.get("modelUsage") or {}).values()
            return (r["total_cost_usd"], sum(m.get(k, 0) for m in model for k in KUNCI),
                    sum(m.get("cacheReadInputTokens", 0) for m in model))
    return None


def kumpulkan():
    daftar, info, gagal, halaman, kejadian = {}, {}, set(), {}, {}
    lanjut, ada_daftar = None, False
    for _, alat, masukan, data in hasil_alat():
        sid = masukan.get("session_id")
        if alat == "list_sessions" and data and masukan.get("mine") and not masukan.get("children"):
            daftar.update({s["id"]: s for s in data.get("data") or []})
            if not masukan.get("after_id"):
                ada_daftar = True
            if ada_daftar:
                lanjut = data.get("last_id") if data.get("has_more") else None
        elif alat == "get_session":
            if data:
                info[data["id"]] = data
            elif sid:
                gagal.add(sid)
        elif alat == "list_events" and sid and "result" in (masukan.get("kinds") or []):
            if data is None:
                halaman.setdefault(sid, []).append(None)
                continue
            if not masukan.get("before_id"):
                halaman[sid] = []
                kejadian.pop(sid, None)
            halaman.setdefault(sid, []).append(data.get("first_id") if data.get("has_more") else None)
            if sid not in kejadian and dari_kejadian(data):
                kejadian[sid] = dari_kejadian(data)
    return daftar, ada_daftar, lanjut, info, gagal, halaman, kejadian


def di_repo(info):
    sumber = (info.get("session_context") or {}).get("sources") or []
    return any(((s.get("git_repository") or {}).get("url") or "").lower().removesuffix(".git").endswith("/" + REPO)
               for s in sumber)


def juta(x):
    return f"{x / 1e6:,.1f} jt".replace(",", "_").replace(".", ",").replace("_", ".")


def baris(nama, angka):
    return f"| {nama} | {juta(angka[1])} | {usd(angka[0])} |"


def jumlah(daftar):
    return tuple(sum(x[i] for x in daftar) for i in range(3))


def main():
    daftar, ada_daftar, lanjut, info, gagal, halaman, kejadian = kumpulkan()
    cloud = [s for s, d in daftar.items() if d.get("environment_kind") != "bridge"]
    perang = [s for s in cloud if s in info and di_repo(info[s])]

    perlu = []
    if not ada_daftar:
        perlu.append('list_sessions {"limit": 30, "mine": true}')
    elif lanjut:
        perlu.append(f'list_sessions {{"limit": 30, "mine": true, "after_id": "{lanjut}"}}')
    perlu += [f'get_session {{"session_id": "{s}"}}' for s in cloud if s not in info and s not in gagal]
    for s in perang:
        h = halaman.get(s, [])
        if s in kejadian or len(h) >= MAKS_HALAMAN or (h and not h[-1]):
            continue
        sebelum = f', "before_id": "{h[-1]}"' if h else ""
        perlu.append(f'list_events {{"session_id": "{s}", "kinds": ["result"], "limit": 100{sebelum}}}')
    if perlu:
        print(f"BELUM LENGKAP: {len(perlu)} panggilan lagi. Panggil sekarang, sekaligus, "
              f"dengan awalan {ALAT}, lalu jalankan skrip ini lagi:")
        print("\n".join(perlu[:MAKS_PANGGILAN]))
        return

    baris_tabel, episode, lain, kosong = [], {}, [], []
    for s in perang:
        d = info[s]
        judul = re.sub(r"[|\r\n]+", " ", d.get("title") or s)
        tag = set(d.get("tags") or [])
        # Dua-duanya batas bawah: catatan giliran dan ringkasan sesi. Ambil yang lebih besar.
        a, b = kejadian.get(s), dari_ringkasan(d)
        if not (a or b):
            kosong.append(judul)
            continue
        angka = max(x for x in (a, b) if x)
        if not a:
            judul += "*"
        nomor = next((m[1] for t in sorted(tag) if (m := re.fullmatch(r"(?:eps-)?(\d{3})", t))), None)
        if tag & BUKAN_PERANG:
            lain.append((judul, angka))
        elif nomor:
            episode.setdefault(nomor, []).append(angka)
        else:
            baris_tabel.append((judul, angka))

    per_episode = {k: jumlah(v) for k, v in sorted(episode.items())}
    if per_episode:
        baris_tabel.append((f"Episode {min(per_episode)}–{max(per_episode)} "
                            f"({sum(map(len, episode.values()))} sesi)", jumlah(per_episode.values())))
    total = jumlah([a for _, a in baris_tabel])
    print(f"Diambil {datetime.now(WIB):%Y-%m-%d %H:%M} WIB\n")
    print("| Sesi | Total token | Setara biaya API |\n|---|---:|---:|")
    for nama, a in sorted(baris_tabel, key=lambda x: -x[1][0]):
        print(baris(nama, a))
    print(f"| **Total** | **{juta(total[1])}** | **{usd(total[0])}** |")
    if total[1]:
        print(f"\nPorsi baca ulang: {100 * total[2] / total[1]:.1f}%".replace(".", ","))
    if per_episode:
        print("\n| Episode | Total token | Setara biaya API |\n|---|---:|---:|")
        for k, a in per_episode.items():
            print(baris(k, a))
    if lain:
        print("\nDi repo ini tapi bukan konten perang, tidak masuk total:")
        for nama, a in lain:
            print(f"- {nama}: {usd(a[0])}")
    print("\nCATATAN:")
    if any(nama.endswith("*") for nama, _ in baris_tabel + lain):
        print("- * dari ringkasan sesi, bisa lebih rendah dari aslinya.")
    if kosong:
        print(f"- Belum ada angka, tidak masuk total: {'; '.join(kosong)}")
    if any(s in gagal and s not in info for s in cloud):
        print(f"- {sum(s in gagal and s not in info for s in cloud)} sesi menolak dibaca, repo-nya tidak diketahui.")
    laptop = len(daftar) - len(cloud)
    if laptop:
        print(f"- {laptop} sesi jalan di komputer user, pemakaiannya tidak terbaca (repo apa pun).")
    print("- Perkiraan tarif API, bukan tagihan.")
