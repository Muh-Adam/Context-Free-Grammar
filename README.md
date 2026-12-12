# Grammar Depths

Game dungeon pixel untuk belajar **Context-Free Grammar (CFG)**, derivasi, ambiguitas, PDA, dan pemanfaatan Teori Bahasa Formal & Automata. Dibangun dengan Next.js (App Router) + TypeScript.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
# produksi
npm run build && npm start
```

Butuh Node.js 20 atau lebih baru.

## Isi game

| Ruangan | Materi | Monster | Artefak | Mini-game uji |
| --- | --- | --- | --- | --- |
| 1. Gerbang Aksara | Definisi CFG, hierarki Chomsky, mengapa CFG | Goblin Reguler | Rune Bebas Konteks | Penimbang Produksi (klasifikasi) |
| 2. Gua Derivasi | Derivasi, leftmost/rightmost, parse tree | Lendir Rekursif | Pedang Leftmost | Tungku Derivasi |
| 3. Lorong Kembar | Ambiguitas, prioritas operator | Hydra Ambigu | Perisai Prioritas | Tempa Prioritas |
| 4. Bengkel Perancang | Pola merancang CFG, CNF, CYK | Golem Bentuk Normal | Landasan Penempa | Penempaan Grammar |
| 5. Menara Tumpukan | PDA, stack, nondeterminisme | Hantu LIFO | Kunci Tumpukan | Mesin Tumpukan (simulator PDA) |
| 6. Takhta Pemanfaatan | Penerapan teori di dunia nyata | Lich Tak Terputuskan | Mahkota Automata | Pemilah Alat |

Alur tiap ruangan: **Gulungan** (materi) → **Uji** (mini-game opsional, hadiah sekali) → **Boss** (5 soal, 3 nyawa). Soal yang salah muncul lagi di akhir. Progres (XP, koin, artefak) tersimpan di `localStorage`.

## Struktur

```
app/            halaman: / (judul), /map, /room/[id], /vault
components/     Sprite, Battle, LessonView, TreeView, trials/*
lib/rooms.ts    SEMUA konten materi, soal, dan data mini-game (edit di sini)
lib/sprites.ts  sprite piksel sebagai grid karakter
lib/audio.ts    SFX & musik ambient, disintesis dengan Web Audio (tanpa file audio)
lib/store.tsx   state game + penyimpanan progres
```

## Catatan

- **SFX** disintesis di browser, jadi tidak ada aset audio. Audio baru aktif setelah klik/tekan tombol pertama (aturan browser). Musik ambient bisa dinyalakan di Pengaturan.
- **Sprite** digambar dari grid karakter ke SVG `crispEdges`. Untuk menambah sprite, tambahkan entri di `lib/sprites.ts`.
- Menambah materi: tambahkan objek `Room` baru di `lib/rooms.ts`; peta dan brankas menyesuaikan otomatis.
- Pintasan: `1`–`4` menjawab di pertarungan, `↑ ↓ Enter` di menu judul.
