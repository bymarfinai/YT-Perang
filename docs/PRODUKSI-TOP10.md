# Produksi Top 10 (dari IDE-EPISODE.md) — catatan kerja

Permintaan user (2 Des 2026): bikin animasi 10 ide peringkat teratas. Kredit ElevenLabs habis → semua "VO menyusul"
(narasi + animasi + timing estimasi, voice.mp3 hening, meta vo_pending:true, status built).

Arsitektur baru: episode = `episodes/NNN-*/story.js` (bagian //@@SET //@@STORY //@@SFX //@@UPDATE) yang digabung
otomatis dengan `engine/story-template.html` oleh `buildEpisode` (lib.mjs → composeStory). Template menyediakan:
TOWN (array objek kota, sembunyikan untuk set lain), PRESET_B / r.pb ('golden','night','dusk','desert','sea','storm'),
MUSIC_MODE ('march','eerie','spy','comic'), SFX tambahan (gun, wail, beep, splash, jet, click, type, static, squawk, creak),
helper addTo/twins/shadowAt/cardPaper/backOut/pop3D/popCard, fitFrame, CAP_HIDE, DIPS, FLASHES, PK (props.js), Y (teks 3D).

| No | Slug | Ide | Mood musik | Status |
|---|---|---|---|---|
| 004 | ghost-tape-no-10 | Operation Wandering Soul | eerie | built (VO menyusul) |
| 005 | project-azorian | Glomar Explorer & K-129 | spy | built (VO menyusul) |
| 006 | emu-war | Emu War 1932 | comic | built (VO menyusul) |
| 007 | pulau-run-manhattan | Run ditukar Manhattan | march | built (VO menyusul) |
| 008 | kryptos | Patung sandi CIA | spy | built (VO menyusul) |
| 009 | f-117-nighthawk | Pesawat siluman kotak-kotak | spy | built (VO menyusul) |
| 010 | bom-kelelawar | Project X-Ray | comic | built (VO menyusul) |
| 011 | u2-dan-ufo | U-2 dikira UFO | eerie | built (VO menyusul) |
| 012 | operation-northwoods | Rencana false flag 1962 | spy | built (VO menyusul) |
| 013 | peta-kabur-monopoly | MI9 & Monopoly | march | built (VO menyusul) |
| 014 | project-pigeon | Merpati pemandu bom (B.F. Skinner) | comic | built (VO menyusul) |
| 015 | wojtek-beruang-tentara | Beruang jadi kopral Polandia | march | built (VO menyusul) |
| 016 | chicken-tax | Tarif ayam 1963 → pikap 25% | comic | built (VO menyusul) |
| 017 | sr71-blackbird | Pesawat yang bocor bensin | march | built (VO menyusul) |
| 018 | project-habakkuk | Kapal induk dari es (pykrete) | march | built (VO menyusul) |
