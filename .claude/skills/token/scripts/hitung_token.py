#!/usr/bin/env python3
"""Ringkasan pemakaian token Claude Code lewat ccusage (telemetri dimatikan)."""
import json, os, shutil, subprocess, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

CCUSAGE = "ccusage@20.1.4"          # versi dikunci; naikkan hanya setelah dicoba
ZONA, WIB = "Asia/Jakarta", timezone(timedelta(hours=7))
ENV = {**os.environ, "CCUSAGE_TELEMETRY_DISABLED": "1", "DO_NOT_TRACK": "1", "NO_COLOR": "1"}
JENIS = (("Baca ulang (cache)", "cacheReadTokens"), ("Simpan ke cache", "cacheCreationTokens"),
         ("Masukan baru", "inputTokens"), ("Ditulis Claude", "outputTokens"))


def ambil(perintah):
    """Harga online dulu supaya model baru ikut dihitung; kalau gagal, harga bawaan."""
    npx = shutil.which("npx")       # di Windows ketemunya npx.cmd
    if not npx:
        sys.exit("GAGAL: npx tidak ada. Pasang Node.js dulu.")
    galat = ""
    for tambahan in ([], ["--offline"]):
        cmd = [npx, "-y", CCUSAGE, "claude", perintah, "--json", "-z", ZONA, *tambahan]
        try:
            p = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", timeout=90, env=ENV)
        except subprocess.TimeoutExpired:
            galat = "ccusage tidak selesai dalam 90 detik"
            continue
        try:
            return json.loads(p.stdout)
        except ValueError:
            galat = (p.stderr or p.stdout).strip()[-500:]
    sys.exit(f"GAGAL menjalankan ccusage: {galat}")


def sesi_ini(daftar):
    """ID sesi dari Claude Code; kalau tidak ada, sesi yang terakhir aktif."""
    sid = os.environ.get("CLAUDE_CODE_SESSION_ID") or os.environ.get("CLAUDE_SESSION_ID")
    cocok = next((s for s in daftar if s.get("sessionId") == sid), None)
    return cocok or max(daftar, key=lambda s: s.get("lastActivity") or "", default=None)


def n(x):
    return f"{x:,}".replace(",", ".")


def usd(x):
    return "$" + f"{x:,.2f}".replace(",", "_").replace(".", ",").replace("_", ".")


def persen(a, b):
    return f"{100 * a / b:.1f}%".replace(".", ",") if b else "-"


def main():
    mode = sys.argv[1].lower() if len(sys.argv) > 1 else ""
    if mode not in ("", "hari", "semua", "perang"):
        sys.exit("Pilihan: (kosong), hari, semua, atau perang")
    if mode == "perang":
        sys.dont_write_bytecode = True
        import token_perang
        return token_perang.main()
    sesi, harian = ambil("session").get("sessions", []), ambil("daily").get("daily", [])
    s = sesi_ini(sesi)
    if not s:
        sys.exit("Belum ada log Claude Code di komputer ini.")
    kini = datetime.now(WIB).strftime("%Y-%m-%d")
    h = next((d for d in harian if d["date"] == kini), {})

    print(f"| | Sesi ini | Hari ini ({kini}, WIB) |\n|---|---:|---:|")
    for nama, k in JENIS:
        print(f"| {nama} | {n(s.get(k, 0))} | {n(h.get(k, 0))} |")
    print(f"| **Total** | **{n(s['totalTokens'])}** | **{n(h.get('totalTokens', 0))}** |")
    print(f"| Porsi baca ulang | {persen(s['cacheReadTokens'], s['totalTokens'])} | "
          f"{persen(h.get('cacheReadTokens', 0), h.get('totalTokens', 0))} |")
    print(f"| Perkiraan biaya (tarif API) | {usd(s['totalCost'])} | {usd(h.get('totalCost', 0))} |")

    print("\n| Model di sesi ini | Ditulis Claude | Biaya |\n|---|---:|---:|")
    tanpa_harga = set()
    for b in s.get("modelBreakdowns", []):
        isi = sum(b.get(k, 0) for _, k in JENIS)
        if isi and not b["cost"]:
            tanpa_harga.add(b["modelName"])
        print(f"| {b['modelName']} | {n(b['outputTokens'])} | {usd(b['cost'])} |")

    if mode == "hari":
        print("\n| Tanggal | Total token | Ditulis Claude | Biaya |\n|---|---:|---:|---:|")
        for d in harian:
            print(f"| {d['date']} | {n(d['totalTokens'])} | {n(d['outputTokens'])} | {usd(d['totalCost'])} |")
    if mode == "semua":
        print("\n| Sesi | Proyek | Terakhir aktif | Total token | Biaya |\n|---|---|---|---:|---:|")
        for x in sesi:
            print(f"| {x['sessionId'][:8]} | {Path(x.get('projectPath') or '-').name} | "
                  f"{(x.get('lastActivity') or '')[:10]} | {n(x['totalTokens'])} | {usd(x['totalCost'])} |")

    if tanpa_harga:
        print(f"\nPERINGATAN: harga {', '.join(sorted(tanpa_harga))} belum ada, "
              "jadi dihitung $0. Biaya sebenarnya lebih tinggi.")


if __name__ == "__main__":
    main()
