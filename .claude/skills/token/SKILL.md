---
name: token
description: Hitung pemakaian token dan perkiraan biaya Claude Code di sesi ini, hari ini, dan per hari, memakai ccusage. Pakai saat user mengetik /token atau bertanya berapa token/biaya yang sudah terpakai.
argument-hint: "[hari|semua]"
allowed-tools: Bash(python3 *hitung_token.py*)
---

# Hitung token

1. Jalankan sekali, tanpa membaca berkas lain:

   ```bash
   python3 "${CLAUDE_SKILL_DIR}/scripts/hitung_token.py" $ARGUMENTS
   ```

   Kalau `${CLAUDE_SKILL_DIR}` kosong, pakai `.claude/skills/token/scripts/hitung_token.py` dari akar repo.
   - tanpa argumen: sesi ini dan hari ini
   - `hari`: ditambah rincian per hari
   - `semua`: ditambah semua sesi di komputer ini

2. Tampilkan tabel keluarannya apa adanya, lalu paling banyak dua kalimat penjelasan dalam bahasa Indonesia santai. Jangan mengarang angka yang tidak ada di keluaran.

3. Selalu sampaikan baris `PERINGATAN` kalau ada.

## Arti angkanya
- **Baca ulang (cache):** percakapan lama yang dibaca lagi tiap giliran. Kalau porsinya di atas 90% dan sesinya panjang, sarankan sesi baru untuk topik baru.
- **Biaya:** setara tarif API, bukan tagihan langganan dan bukan sisa limit.
- Agen bantu ikut dihitung ke sesi induknya.
- Hanya log di komputer ini yang terbaca. Di sesi cloud, isinya cuma sesi itu sendiri; di laptop, sesi cloud tidak ikut.
- Giliran yang sedang berjalan belum lengkap tercatat.

## Kalau gagal
Butuh Node.js (`npx`) dan akses ke registry.npmjs.org. Sampaikan pesan galatnya; jangan memasang apa pun tanpa izin user.
