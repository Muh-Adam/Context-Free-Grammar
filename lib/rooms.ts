import type { Room } from "./types";

export const ROOMS: Room[] = [
  /* ───────────────────────── 1. GERBANG AKSARA ───────────────────────── */
  {
    id: "gerbang",
    index: 1,
    name: "Gerbang Aksara",
    subtitle: "What & Why: apa itu CFG dan mengapa ia dibutuhkan",
    topic: "Definisi CFG, hierarki Chomsky, keterbatasan grammar reguler",
    monster: "goblin",
    monsterName: "Goblin Reguler",
    monsterTaunt: "Aku cuma ingat state! Coba hitung a dan b tanpa memori, kalau bisa!",
    monsterHp: 5,
    artifact: "rune",
    artifactName: "Rune Bebas Konteks",
    artifactLore:
      "Batu bertuliskan A → γ. Satu nonterminal di kiri, apa pun di kanan, dan tak peduli siapa tetangganya.",
    trial: "sort",
    trialName: "Penimbang Produksi",
    lessons: [
      {
        title: "Apa itu CFG?",
        blocks: [
          {
            t: "p",
            c: "**Context-Free Grammar** (tata bahasa bebas konteks) adalah grammar **Tipe 2** dalam Hierarki Chomsky. Disebut “bebas konteks” karena sebuah nonterminal dapat diganti **tanpa memperhatikan simbol di sekelilingnya**.",
          },
          { t: "code", c: "G = (V, Σ, P, S)" },
          {
            t: "ul",
            c: [
              "**V**: himpunan variabel atau nonterminal, misalnya {S, A, B}",
              "**Σ**: himpunan terminal, misalnya {a, b}",
              "**P**: himpunan aturan produksi",
              "**S**: simbol awal, S ∈ V",
            ],
          },
          {
            t: "note",
            kind: "tip",
            c: "Bentuk setiap produksi: **A → γ**, dengan A ∈ V (tepat **satu** nonterminal) dan γ ∈ (V ∪ Σ)* (boleh kosong, ε).",
          },
        ],
      },
      {
        title: "Contoh paling dasar",
        blocks: [
          {
            t: "p",
            c: "Bahasa yang dihasilkan grammar, **L(G)**, adalah semua string terminal w yang dapat diturunkan dari S, ditulis S ⇒* w. Bahasa yang dapat dihasilkan CFG disebut **Context-Free Language (CFL)**.",
          },
          { t: "code", c: "S → aSb | ε" },
          {
            t: "p",
            c: "Grammar ini menghasilkan bahasa **{aⁿbⁿ | n ≥ 0}**, yaitu ε, ab, aabb, aaabbb, dan seterusnya.",
          },
          {
            t: "table",
            head: ["Istilah", "Arti"],
            rows: [
              ["Derivasi", "Urutan penerapan aturan produksi dari S sampai string terminal"],
              ["Leftmost derivation", "Pada tiap langkah, nonterminal paling kiri yang diganti"],
              ["Rightmost derivation", "Pada tiap langkah, nonterminal paling kanan yang diganti"],
              ["Parse tree", "Pohon struktur derivasi; akar = S, daun = terminal"],
              ["Ambigu", "Ada string dengan lebih dari satu parse tree"],
            ],
          },
        ],
      },
      {
        title: "Posisi dalam hierarki",
        blocks: [
          {
            t: "table",
            head: ["Tipe", "Grammar", "Mesin pengenal"],
            rows: [
              ["3", "Regular", "Finite Automaton"],
              ["2", "Context-Free", "Pushdown Automaton (PDA)"],
              ["1", "Context-Sensitive", "Linear Bounded Automaton"],
              ["0", "Unrestricted", "Turing Machine"],
            ],
          },
          { t: "hier" },
          {
            t: "p",
            c: "Inklusi bahasanya: **Regular ⊂ Context-Free ⊂ Context-Sensitive ⊂ Recursively Enumerable**.",
          },
        ],
      },
      {
        title: "Mengapa CFG dibutuhkan?",
        blocks: [
          {
            t: "p",
            c: "**Keterbatasan grammar reguler.** Finite automaton tidak punya memori selain state, sehingga tidak bisa “menghitung” tanpa batas. Bahasa {aⁿbⁿ | n ≥ 0} **tidak reguler**, karena mesin harus mengingat berapa banyak a yang sudah dibaca.",
          },
          {
            t: "p",
            c: "**Kekuatan CFG: struktur bersarang (nested).** Kurung berpasangan, tag HTML yang dibuka lalu ditutup, dan ekspresi aritmetika bersusun hanya bisa dijelaskan secara alami oleh CFG.",
          },
          {
            t: "ul",
            c: [
              "Mendefinisikan **sintaks bahasa pemrograman** (notasi BNF pada dasarnya adalah CFG).",
              "Dasar dari **parser** pada compiler dan interpreter.",
              "Memodelkan **struktur kalimat** pada pemrosesan bahasa alami.",
              "Cukup ekspresif, tetapi masih bisa diproses efisien dibanding Tipe 0 atau Tipe 1.",
            ],
          },
        ],
      },
      {
        title: "Kekuatan dan batas",
        blocks: [
          {
            t: "p",
            c: "**Sifat penutupan.** CFL tertutup terhadap **gabungan (union)**, **konkatenasi**, dan **bintang Kleene**. CFL **tidak** tertutup terhadap **irisan** dan **komplemen**.",
          },
          {
            t: "p",
            c: "**Batas kemampuan.** Bahasa {aⁿbⁿcⁿ | n ≥ 1} **bukan** CFL, karena satu stack tidak cukup untuk mencocokkan tiga kelompok huruf sekaligus. Ini dibuktikan dengan *pumping lemma untuk CFL*. Bahasa itu baru bisa dihasilkan grammar Tipe 1 atau Tipe 0.",
          },
          {
            t: "note",
            kind: "warn",
            c: "Jangan terlalu percaya diri: CFG kuat untuk struktur bersarang, tetapi bukan jawaban untuk semua bahasa.",
          },
        ],
      },
    ],
    questions: [
      {
        q: "Apa bentuk setiap aturan produksi pada CFG?",
        options: [
          "A → γ, dengan sisi kiri tepat satu nonterminal",
          "AB → γ, dengan sisi kiri dua nonterminal",
          "aA → γ, dengan sisi kiri berisi konteks terminal",
          "γ → A, dengan sisi kanan satu nonterminal",
        ],
        answer: 0,
        why: "Sisi kiri CFG selalu tepat satu nonterminal. Itulah arti “bebas konteks”: penggantian tidak melihat simbol di sekitarnya.",
      },
      {
        q: "Bahasa apa yang dihasilkan grammar S → aSb | ε ?",
        options: ["{aⁿbᵐ | n, m ≥ 0}", "{aⁿbⁿ | n ≥ 0}", "{aⁿb²ⁿ | n ≥ 0}", "{aⁿbⁿcⁿ | n ≥ 0}"],
        answer: 1,
        why: "Setiap aSb menambah satu a di kiri dan satu b di kanan, jadi jumlahnya selalu sama. Hasilnya ε, ab, aabb, aaabbb, …",
      },
      {
        q: "Mengapa {aⁿbⁿ | n ≥ 0} tidak bisa dikenali finite automaton?",
        options: [
          "Karena alfabetnya terlalu besar",
          "Karena string-nya selalu tak hingga panjang",
          "Karena finite automaton tidak punya memori selain state, sehingga tak bisa menghitung tanpa batas",
          "Karena finite automaton tidak boleh membaca huruf b",
        ],
        answer: 2,
        why: "Mesin harus mengingat berapa banyak a yang sudah dibaca. Jumlah state terbatas, sedangkan n tidak terbatas.",
      },
      {
        q: "Mesin pengenal untuk bahasa Tipe 2 (context-free) adalah…",
        options: ["Finite Automaton", "Linear Bounded Automaton", "Turing Machine", "Pushdown Automaton (PDA)"],
        answer: 3,
        why: "Tipe 3 dikenali Finite Automaton, Tipe 2 oleh PDA, Tipe 1 oleh Linear Bounded Automaton, Tipe 0 oleh Turing Machine.",
      },
      {
        q: "CFL TIDAK tertutup terhadap operasi mana?",
        options: ["Gabungan (union)", "Konkatenasi", "Bintang Kleene", "Irisan"],
        answer: 3,
        why: "CFL tertutup terhadap union, konkatenasi, dan bintang Kleene, tetapi tidak tertutup terhadap irisan dan komplemen.",
      },
    ],
    sort: {
      categories: [
        { id: "cfg", label: "Produksi CFG", hint: "Sisi kiri tepat satu nonterminal" },
        { id: "no", label: "Bukan CFG", hint: "Sisi kiri lebih dari satu simbol" },
      ],
      items: [
        { text: "S → aSb", cat: "cfg", why: "Sisi kiri hanya S, satu nonterminal." },
        { text: "A → ε", cat: "cfg", why: "Sisi kanan boleh kosong (ε). Sisi kiri tetap satu nonterminal." },
        { text: "aA → ab", cat: "no", why: "Sisi kiri aA memuat terminal a sebagai konteks. Ini bentuk context-sensitive." },
        { text: "S → SS", cat: "cfg", why: "Sisi kanan boleh berisi nonterminal yang sama. Sisi kiri tetap satu." },
        { text: "AB → BA", cat: "no", why: "Sisi kiri berisi dua nonterminal, jadi bukan bentuk A → γ." },
        { text: "S → ( S )", cat: "cfg", why: "Satu nonterminal di kiri, campuran terminal dan nonterminal di kanan." },
        { text: "aSb → ab", cat: "no", why: "Sisi kiri aSb lebih dari satu simbol. S hanya diganti bila diapit a dan b." },
      ],
    },
  },

  /* ───────────────────────── 2. GUA DERIVASI ───────────────────────── */
  {
    id: "derivasi",
    index: 2,
    name: "Gua Derivasi",
    subtitle: "How: derivasi, leftmost/rightmost, dan parse tree",
    topic: "Cara CFG menghasilkan string",
    monster: "slime",
    monsterName: "Lendir Rekursif",
    monsterTaunt: "Bloop! Aku membelah diri terus-menerus. Bisakah kamu menghabisiku sampai ke daun?",
    monsterHp: 5,
    artifact: "sword",
    artifactName: "Pedang Leftmost",
    artifactLore: "Selalu menebas nonterminal paling kiri lebih dulu. Lurus, rapi, dan bisa ditelusuri.",
    trial: "derive",
    trialName: "Tungku Derivasi",
    lessons: [
      {
        title: "Derivasi",
        blocks: [
          {
            t: "p",
            c: "Produksi diterapkan dengan mengganti **satu nonterminal** dengan sisi kanan aturannya, sampai tersisa string terminal. Contoh grammar:",
          },
          { t: "code", c: "S → aSb\nS → ε" },
          { t: "p", c: "Derivasi untuk **aaabbb**:" },
          { t: "code", c: "S ⇒ aSb ⇒ aaSbb ⇒ aaaSbbb ⇒ aaabbb" },
          { t: "p", c: "Pada langkah terakhir, S diganti ε." },
        ],
      },
      {
        title: "Leftmost dan rightmost",
        blocks: [
          {
            t: "ul",
            c: [
              "**Leftmost derivation**: pada tiap langkah, nonterminal **paling kiri** yang diganti.",
              "**Rightmost derivation**: pada tiap langkah, nonterminal **paling kanan** yang diganti.",
            ],
          },
          {
            t: "p",
            c: "Contoh tambahan dengan grammar S → AB, A → a, B → b:",
          },
          { t: "code", c: "Leftmost : S ⇒ AB ⇒ aB ⇒ ab\nRightmost: S ⇒ AB ⇒ Ab ⇒ ab" },
          {
            t: "note",
            kind: "bonus",
            c: "Pada dungeon ini, Tungku Derivasi memakai leftmost derivation: nonterminal paling kiri otomatis menyala.",
          },
        ],
      },
      {
        title: "Parse tree",
        blocks: [
          {
            t: "p",
            c: "Parse tree menunjukkan **struktur** string, bukan hanya urutan penggantian. Akar = S, daun = terminal. Untuk **aabb**, akar S bercabang menjadi a, S, b; S di tengah bercabang lagi menjadi a, S, b; S paling dalam menjadi ε.",
          },
          {
            t: "trees",
            trees: [
              {
                l: "S",
                c: [
                  { l: "a" },
                  { l: "S", c: [{ l: "a" }, { l: "S", c: [{ l: "ε" }] }, { l: "b" }] },
                  { l: "b" },
                ],
              },
            ],
            captions: ["Parse tree untuk aabb. Daun dari kiri ke kanan: a, a, ε, b, b = aabb."],
          },
        ],
      },
      {
        title: "Contoh klasik",
        blocks: [
          { t: "p", c: "**Kurung berpasangan**: grammar S → SS | ( S ) | ε. Pencocokan kurung adalah masalah klasik yang membutuhkan stack." },
          { t: "code", c: "S ⇒ ( S ) ⇒ ( ( S ) ) ⇒ ( ( ) )" },
          { t: "p", c: "**Palindrom atas {a, b}**: grammar S → aSa | bSb | a | b | ε." },
          { t: "code", c: "S ⇒ aSa ⇒ abSba ⇒ abbba   (langkah terakhir: S → b)" },
        ],
      },
    ],
    questions: [
      {
        q: "Pada satu langkah derivasi, apa yang dilakukan?",
        options: [
          "Mengganti satu nonterminal dengan sisi kanan salah satu produksinya",
          "Menghapus semua terminal sekaligus",
          "Mengganti satu terminal dengan nonterminal",
          "Menukar posisi dua nonterminal",
        ],
        answer: 0,
        why: "Derivasi adalah penggantian berulang: satu nonterminal diganti sisi kanan aturan produksinya sampai hanya terminal yang tersisa.",
      },
      {
        q: "Pada leftmost derivation, nonterminal mana yang diganti di tiap langkah?",
        options: ["Yang paling kanan", "Yang paling kiri", "Yang dipilih acak", "Yang paling banyak muncul"],
        answer: 1,
        why: "Leftmost = selalu nonterminal paling kiri. Rightmost = selalu yang paling kanan.",
      },
      {
        q: "Di parse tree, apa yang menjadi akar dan apa yang menjadi daun?",
        options: [
          "Akar terminal, daun nonterminal",
          "Akar ε, daun S",
          "Akar S (simbol awal), daun terminal",
          "Akar dan daun sama-sama nonterminal",
        ],
        answer: 2,
        why: "Akar adalah simbol awal S, daun adalah terminal (atau ε). Membaca daun dari kiri ke kanan menghasilkan string.",
      },
      {
        q: "Dengan S → aSb | ε, berapa kali aturan S → aSb dipakai untuk menurunkan aaabbb?",
        options: ["2 kali", "4 kali", "6 kali", "3 kali"],
        answer: 3,
        why: "Ada tiga pasang a dan b, jadi S → aSb dipakai 3 kali, lalu S → ε dipakai sekali di akhir.",
      },
      {
        q: "Grammar S → SS | ( S ) | ε menghasilkan string yang mana?",
        options: ["(()()", "())(", "(()())", ")("],
        answer: 2,
        why: "(()()) memiliki kurung yang cocok dan bersarang. Tiga pilihan lain tidak seimbang atau terbalik.",
      },
    ],
    derive: [
      {
        title: "Gulungan I: aabb",
        goal: ["a", "a", "b", "b"],
        start: "S",
        rules: { S: [["a", "S", "b"], []] },
        nonterminals: ["S"],
        tip: "Pakai S → aSb dua kali, lalu tutup dengan ε.",
      },
      {
        title: "Gulungan II: (())()",
        goal: ["(", "(", ")", ")", "(", ")"],
        start: "S",
        rules: { S: [["S", "S"], ["(", "S", ")"], []] },
        nonterminals: ["S"],
        tip: "Mulai dengan S → SS: pasangan kiri bersarang, pasangan kanan sederhana.",
      },
      {
        title: "Gulungan III: abbba (palindrom)",
        goal: ["a", "b", "b", "b", "a"],
        start: "S",
        rules: { S: [["a", "S", "a"], ["b", "S", "b"], ["a"], ["b"], []] },
        nonterminals: ["S"],
        tip: "Kupas dari luar: a…a, lalu b…b, lalu satu b di tengah.",
      },
    ],
  },

  /* ───────────────────────── 3. LORONG KEMBAR ───────────────────────── */
  {
    id: "ambigu",
    index: 3,
    name: "Lorong Kembar",
    subtitle: "Ambiguitas: satu string, dua pohon",
    topic: "Grammar ambigu, prioritas operator, undecidability",
    monster: "hydra",
    monsterName: "Hydra Ambigu",
    monsterTaunt: "Satu kalimat, banyak kepala! Pohon mana yang kau maksud?",
    monsterHp: 5,
    artifact: "shield",
    artifactName: "Perisai Prioritas",
    artifactLore: "Terukir dua aturan: perkalian lebih dulu, lalu penjumlahan. Tidak ada kepala kedua yang bisa menembusnya.",
    trial: "derive",
    trialName: "Tempa Prioritas",
    lessons: [
      {
        title: "Apa itu ambigu?",
        blocks: [
          {
            t: "p",
            c: "Sebuah grammar disebut **ambigu** bila ada string yang punya **lebih dari satu parse tree**. Contoh klasik:",
          },
          { t: "code", c: "E → E + E | E * E | id" },
          { t: "p", c: "String **id + id * id** punya dua parse tree." },
        ],
      },
      {
        title: "Dua pohon, dua makna",
        blocks: [
          {
            t: "trees",
            trees: [
              {
                l: "E",
                c: [
                  { l: "E", c: [{ l: "E", c: [{ l: "id" }] }, { l: "+" }, { l: "E", c: [{ l: "id" }] }] },
                  { l: "*" },
                  { l: "E", c: [{ l: "id" }] },
                ],
              },
              {
                l: "E",
                c: [
                  { l: "E", c: [{ l: "id" }] },
                  { l: "+" },
                  { l: "E", c: [{ l: "E", c: [{ l: "id" }] }, { l: "*" }, { l: "E", c: [{ l: "id" }] }] },
                ],
              },
            ],
            captions: [
              "Pohon A: (id + id) * id, penjumlahan dikerjakan lebih dulu.",
              "Pohon B: id + (id * id), perkalian dikerjakan lebih dulu.",
            ],
          },
          {
            t: "note",
            kind: "warn",
            c: "Dua pohon berarti dua makna. Compiler tidak boleh menebak-nebak, jadi grammar ambigu harus dirapikan.",
          },
        ],
      },
      {
        title: "Menjinakkan ambiguitas",
        blocks: [
          {
            t: "p",
            c: "Ambiguitas diatasi dengan **mengubah grammar** agar mengikuti prioritas operator:",
          },
          { t: "code", c: "E → E + T | T\nT → T * F | F\nF → ( E ) | id" },
          {
            t: "p",
            c: "Grammar ini tidak ambigu, dan perkalian otomatis berprioritas lebih tinggi daripada penjumlahan karena terbentuk **lebih dalam** di pohon.",
          },
          {
            t: "trees",
            trees: [
              {
                l: "E",
                c: [
                  { l: "E", c: [{ l: "T", c: [{ l: "F", c: [{ l: "id" }] }] }] },
                  { l: "+" },
                  {
                    l: "T",
                    c: [{ l: "T", c: [{ l: "F", c: [{ l: "id" }] }] }, { l: "*" }, { l: "F", c: [{ l: "id" }] }],
                  },
                ],
              },
            ],
            captions: ["Satu-satunya pohon untuk id + id * id. Perkalian berada lebih dalam."],
          },
        ],
      },
      {
        title: "Fakta penting",
        blocks: [
          {
            t: "ul",
            c: [
              "Ada CFL yang **inherently ambiguous**: semua grammar-nya ambigu.",
              "Memeriksa apakah suatu CFG ambigu adalah masalah yang **tidak dapat diputuskan** (undecidable).",
            ],
          },
          {
            t: "note",
            kind: "tip",
            c: "Artinya tidak ada algoritma yang bisa menjawab “ambigu atau tidak?” untuk semua CFG. Praktisi merancang grammar yang bersih sejak awal.",
          },
        ],
      },
    ],
    questions: [
      {
        q: "Kapan sebuah grammar disebut ambigu?",
        options: [
          "Bila ada string dengan lebih dari satu parse tree",
          "Bila grammar memiliki lebih dari satu nonterminal",
          "Bila grammar memakai ε-production",
          "Bila bahasanya tidak reguler",
        ],
        answer: 0,
        why: "Ambigu = ada string yang punya lebih dari satu parse tree (atau, setara, lebih dari satu leftmost derivation).",
      },
      {
        q: "Untuk E → E + E | E * E | id, string id + id * id punya…",
        options: [
          "Tepat satu parse tree",
          "Paling sedikit dua parse tree",
          "Tidak punya parse tree",
          "Hanya satu, tetapi dua derivasi",
        ],
        answer: 1,
        why: "Bisa dibaca (id + id) * id atau id + (id * id): dua parse tree, jadi grammar ini ambigu.",
      },
      {
        q: "Bagaimana cara mengatasi ambiguitas pada grammar ekspresi?",
        options: [
          "Menghapus operator perkalian",
          "Menambah lebih banyak terminal id",
          "Memakai finite automaton",
          "Mengubah grammar agar mengikuti prioritas operator",
        ],
        answer: 3,
        why: "Grammar dipecah menjadi E, T, F sehingga prioritas operator tertanam di struktur aturan.",
      },
      {
        q: "Pada E → E + T | T, T → T * F | F, F → ( E ) | id, operator mana yang berprioritas lebih tinggi?",
        options: ["Penjumlahan (+)", "Sama tinggi, urutannya acak", "Perkalian (*)", "Tergantung jumlah id"],
        answer: 2,
        why: "Perkalian dibentuk oleh T, yang berada lebih dalam di pohon daripada E, sehingga dikerjakan lebih dulu.",
      },
      {
        q: "Memeriksa apakah suatu CFG ambigu termasuk masalah yang…",
        options: [
          "Bisa diselesaikan dalam O(n)",
          "Selalu jawabannya ya",
          "Tidak dapat diputuskan (undecidable)",
          "Hanya bisa dijawab untuk grammar reguler",
        ],
        answer: 2,
        why: "Tidak ada algoritma umum yang memutuskan ambiguitas CFG. Itu sebabnya grammar dirancang bersih sejak awal.",
      },
    ],
    derive: [
      {
        title: "Gulungan I: id+id*id",
        goal: ["id", "+", "id", "*", "id"],
        start: "E",
        rules: {
          E: [["E", "+", "T"], ["T"]],
          T: [["T", "*", "F"], ["F"]],
          F: [["(", "E", ")"], ["id"]],
        },
        nonterminals: ["E", "T", "F"],
        tip: "Mulai E → E + T. Suku T di kanan kelak menjadi T * F.",
      },
      {
        title: "Gulungan II: (id+id)*id",
        goal: ["(", "id", "+", "id", ")", "*", "id"],
        start: "E",
        rules: {
          E: [["E", "+", "T"], ["T"]],
          T: [["T", "*", "F"], ["F"]],
          F: [["(", "E", ")"], ["id"]],
        },
        nonterminals: ["E", "T", "F"],
        tip: "Seluruh ekspresi adalah satu suku T * F. Kurung muncul dari F → ( E ).",
      },
    ],
  },

  /* ───────────────────────── 4. BENGKEL PERANCANG ───────────────────────── */
  {
    id: "bengkel",
    index: 4,
    name: "Bengkel Perancang",
    subtitle: "Strategi merancang CFG, penyederhanaan, dan CNF",
    topic: "Pola perancangan, ε/unit/useless, Chomsky Normal Form, CYK",
    monster: "golem",
    monsterName: "Golem Bentuk Normal",
    monsterTaunt: "Aku hanya mau aturan A → BC atau A → a. Selain itu, kutumbuk!",
    monsterHp: 5,
    artifact: "anvil",
    artifactName: "Landasan Penempa",
    artifactLore: "Tempat grammar ditempa. Pola yang benar menyatu, aturan yang salah retak.",
    trial: "forge",
    trialName: "Penempaan Grammar",
    lessons: [
      {
        title: "Pola perancangan",
        blocks: [
          {
            t: "table",
            head: ["Pola bahasa", "Ide aturan"],
            rows: [
              ["Pencocokan berpasangan (aⁿbⁿ)", "S → aSb | ε"],
              ["Penggabungan dua bagian (xy)", "S → AB, lalu A dan B menghasilkan bagiannya masing-masing"],
              ["Gabungan dua bahasa (L₁ ∪ L₂)", "S → S₁ | S₂"],
              ["Pengulangan (L*)", "S → S₁S | ε"],
              ["Palindrom", "S → aSa | bSb | ε | a | b"],
            ],
          },
        ],
      },
      {
        title: "Tiga latihan penempa",
        blocks: [
          { t: "p", c: "Ketiga latihan berikut akan kamu tempa langsung di Penempaan Grammar. Kuncinya, tanyakan: **apa yang harus berpasangan, dan apa yang bebas?**" },
          {
            t: "ul",
            c: [
              "**L₁ = {aⁿb²ⁿ}**: setiap a ditemani dua b.",
              "**L₂ = {aⁿbᵐ | n ≥ m ≥ 0}**: jumlah a selalu ≥ jumlah b. Satu aturan menambah a tanpa pasangan b.",
              "**L₃ = {aⁿbᵐcᵐ}**: deretan a bebas, lalu pasangan b dan c.",
            ],
          },
          {
            t: "note",
            kind: "tip",
            c: "Ide jawaban: S → aSbb | ε; S → aSb | aS | ε; S → AB, A → aA | ε, B → bBc | ε.",
          },
        ],
      },
      {
        title: "Penyederhanaan",
        blocks: [
          {
            t: "p",
            c: "Sebelum dianalisis, grammar sering disederhanakan dengan menghapus:",
          },
          {
            t: "ul",
            c: [
              "**ε-production** (aturan yang menghasilkan kosong)",
              "**unit production** (aturan berbentuk A → B)",
              "**simbol yang tidak berguna** (useless symbol)",
            ],
          },
        ],
      },
      {
        title: "Chomsky Normal Form",
        blocks: [
          {
            t: "p",
            c: "Setelah disederhanakan, CFG dapat diubah ke **Chomsky Normal Form (CNF)**: setiap aturan berbentuk",
          },
          { t: "code", c: "A → BC   atau   A → a" },
          {
            t: "p",
            c: "Setiap CFL tanpa ε dapat dihasilkan grammar CNF. Bentuk ini dipakai algoritma **CYK** untuk menentukan apakah string w ∈ L(G) dalam waktu **O(n³)**.",
          },
        ],
      },
    ],
    questions: [
      {
        q: "Bagaimana aturan awal untuk gabungan dua bahasa L₁ ∪ L₂?",
        options: ["S → S₁S₂", "S → S₁ | S₂", "S → S₁S | ε", "S → aSb | ε"],
        answer: 1,
        why: "Gabungan (union) berarti memilih salah satu: S → S₁ | S₂. Penggabungan berurutan (konkatenasi) memakai S → S₁S₂.",
      },
      {
        q: "Aturan awal yang tepat untuk pengulangan L* adalah…",
        options: ["S → S₁ | S₂", "S → SS₁", "S → S₁S | ε", "S → ε"],
        answer: 2,
        why: "S → S₁S | ε menghasilkan nol atau lebih potongan dari L, yaitu L*.",
      },
      {
        q: "Setiap aturan pada Chomsky Normal Form berbentuk…",
        options: ["A → BC atau A → a", "A → aBc", "A → ε saja", "A → B atau A → ε"],
        answer: 0,
        why: "CNF hanya mengizinkan dua bentuk: satu nonterminal menjadi dua nonterminal, atau satu nonterminal menjadi satu terminal.",
      },
      {
        q: "Untuk apa algoritma CYK dipakai?",
        options: [
          "Mengubah CFG menjadi regex",
          "Menghapus ambiguitas",
          "Menghitung jumlah state PDA",
          "Menentukan apakah w ∈ L(G) untuk grammar CNF dalam O(n³)",
        ],
        answer: 3,
        why: "CYK bekerja pada grammar CNF dan memutuskan keanggotaan string dalam waktu kubik terhadap panjang string.",
      },
      {
        q: "Grammar yang tepat untuk {aⁿb²ⁿ | n ≥ 0} adalah…",
        options: ["S → aSb | ε", "S → aSbb | ε", "S → aaSb | ε", "S → SS | ε"],
        answer: 1,
        why: "Setiap a harus ditemani dua b, jadi aSbb. Pilihan aSb hanya menghasilkan jumlah yang sama.",
      },
    ],
    forge: [
      {
        title: "Tempa L₁",
        language: "L₁ = {aⁿb²ⁿ | n ≥ 0}",
        candidates: [
          { id: "a", text: "S → aSbb" },
          { id: "b", text: "S → ε" },
          { id: "c", text: "S → aSb" },
          { id: "d", text: "S → aaSb" },
        ],
        correct: ["a", "b"],
        why: "aSbb menambah satu a dan dua b sekaligus, ε menutup rekursi.",
      },
      {
        title: "Tempa L₂",
        language: "L₂ = {aⁿbᵐ | n ≥ m ≥ 0}",
        candidates: [
          { id: "a", text: "S → aSb" },
          { id: "b", text: "S → aS" },
          { id: "c", text: "S → ε" },
          { id: "d", text: "S → Sb" },
        ],
        correct: ["a", "b", "c"],
        why: "aSb membuat pasangan, aS menambah a tanpa pasangan b. S → Sb akan membuat b lebih banyak dari a, jadi dibuang.",
      },
      {
        title: "Tempa L₃",
        language: "L₃ = {aⁿbᵐcᵐ | n, m ≥ 0}",
        candidates: [
          { id: "a", text: "S → AB" },
          { id: "b", text: "A → aA" },
          { id: "c", text: "A → ε" },
          { id: "d", text: "B → bBc" },
          { id: "e", text: "B → ε" },
          { id: "f", text: "S → aSc" },
        ],
        correct: ["a", "b", "c", "d", "e"],
        why: "A membuat deretan a bebas, B membuat pasangan b dan c. S → aSc salah karena mengikat a dengan c.",
      },
    ],
  },

  /* ───────────────────────── 5. MENARA TUMPUKAN ───────────────────────── */
  {
    id: "menara",
    index: 5,
    name: "Menara Tumpukan",
    subtitle: "Mesin: Pushdown Automaton (what dan how)",
    topic: "PDA, stack LIFO, transisi, nondeterminisme",
    monster: "wraith",
    monsterName: "Hantu LIFO",
    monsterTaunt: "Yang terakhir masuk, yang pertama keluar. Siap menaiki tumpukanku?",
    monsterHp: 5,
    artifact: "key",
    artifactName: "Kunci Tumpukan",
    artifactLore: "Membuka pintu hanya bila tumpukan kembali ke dasar. Tak boleh ada sisa.",
    trial: "pda",
    trialName: "Mesin Tumpukan",
    lessons: [
      {
        title: "Apa itu PDA?",
        blocks: [
          {
            t: "p",
            c: "**Pushdown Automaton** adalah *finite automaton yang dilengkapi stack* (tumpukan). Stack menjadi memori tak terbatas yang diakses dengan aturan **LIFO** (*last in, first out*): hanya elemen teratas yang dapat dibaca, dihapus (pop), atau ditambah (push).",
          },
          { t: "code", c: "M = (Q, Σ, Γ, δ, q₀, Z₀, F)" },
          {
            t: "ul",
            c: [
              "**Q**: himpunan state",
              "**Σ**: alfabet masukan",
              "**Γ**: alfabet stack",
              "**δ**: fungsi transisi",
              "**q₀**: state awal",
              "**Z₀**: simbol dasar stack",
              "**F**: himpunan state akhir",
            ],
          },
          {
            t: "note",
            kind: "tip",
            c: "**Teorema kesetaraan**: bahasa yang diterima PDA tepat sama dengan bahasa yang dihasilkan CFG. Suatu bahasa adalah CFL jika dan hanya jika ada PDA yang menerimanya.",
          },
        ],
      },
      {
        title: "Cara kerja transisi",
        blocks: [
          { t: "code", c: "δ(q, a, X) = {(p, γ)}" },
          {
            t: "p",
            c: "Dibaca: *pada state q, membaca masukan a (atau ε), dengan X di puncak stack, pindah ke state p dan mengganti X dengan string γ.*",
          },
          {
            t: "ul",
            c: ["γ = ε berarti **pop**", "γ = X berarti stack tidak berubah", "γ = YX berarti **push** Y di atas X"],
          },
          {
            t: "p",
            c: "PDA menerima string bila, setelah seluruh masukan terbaca, mesin berada di **state akhir** (penerimaan lewat state akhir) atau **stack kosong** (penerimaan lewat stack kosong).",
          },
        ],
      },
      {
        title: "PDA untuk aⁿbⁿ",
        blocks: [
          {
            t: "p",
            c: "Idenya: dorong satu simbol A ke stack untuk setiap a, lalu buang satu A untuk setiap b. String diterima bila stack kembali ke Z₀ saat masukan habis.",
          },
          {
            t: "code",
            c: "δ(q₀, a, Z₀) = {(q₀, AZ₀)}\nδ(q₀, a, A)  = {(q₀, AA)}\nδ(q₀, b, A)  = {(q₁, ε)}\nδ(q₁, b, A)  = {(q₁, ε)}\nδ(q₁, ε, Z₀) = {(q₂, Z₀)}\nδ(q₀, ε, Z₀) = {(q₂, Z₀)}   (untuk n = 0)",
          },
          {
            t: "table",
            head: ["Langkah", "State", "Sisa masukan", "Stack"],
            rows: [
              ["0", "q₀", "aabb", "Z₀"],
              ["1", "q₀", "abb", "AZ₀"],
              ["2", "q₀", "bb", "AAZ₀"],
              ["3", "q₁", "b", "AZ₀"],
              ["4", "q₁", "ε", "Z₀"],
              ["5", "q₂", "ε", "Z₀"],
            ],
          },
          { t: "p", c: "State akhir **q₂**. Masukan habis dan mesin di state akhir, sehingga **aabb diterima**." },
        ],
      },
      {
        title: "Deterministik vs nondeterministik",
        blocks: [
          {
            t: "p",
            c: "Pada finite automaton, DFA dan NFA setara kuat. Pada PDA tidak demikian: **PDA nondeterministik lebih kuat** daripada PDA deterministik. Contohnya palindrom {wwᴿ}, yang butuh “menebak” titik tengah string.",
          },
          {
            t: "note",
            kind: "bonus",
            c: "Intuisi CFG → PDA: stack dipakai untuk **menyimulasikan leftmost derivation**. Nonterminal di puncak stack diganti sisi kanan produksinya, dan terminal di puncak stack dicocokkan dengan masukan.",
          },
        ],
      },
    ],
    questions: [
      {
        q: "Aturan akses stack pada PDA adalah…",
        options: ["FIFO", "Acak", "LIFO: hanya elemen teratas yang bisa diakses", "Bebas dari bawah ke atas"],
        answer: 2,
        why: "Stack bersifat last in, first out. Hanya puncak yang bisa dibaca, di-pop, atau ditambah.",
      },
      {
        q: "Apa itu Pushdown Automaton?",
        options: [
          "Finite automaton yang dilengkapi stack",
          "Turing machine tanpa pita",
          "Grammar dengan aturan terbalik",
          "Regex dengan memori",
        ],
        answer: 0,
        why: "PDA = finite automaton + stack. Stack memberinya memori tak terbatas untuk struktur bersarang.",
      },
      {
        q: "Pada transisi δ(q, a, X) = {(p, γ)}, γ = ε berarti…",
        options: ["Push simbol baru", "Stack tidak berubah", "Mesin berhenti", "Pop: puncak stack dibuang"],
        answer: 3,
        why: "Mengganti X dengan ε sama dengan membuang X dari puncak stack.",
      },
      {
        q: "Apa isi teorema kesetaraan CFG dan PDA?",
        options: [
          "PDA lebih lemah daripada CFG",
          "Bahasa yang diterima PDA tepat sama dengan bahasa yang dihasilkan CFG",
          "PDA hanya menerima bahasa reguler",
          "CFG hanya setara dengan PDA deterministik",
        ],
        answer: 1,
        why: "Suatu bahasa adalah CFL jika dan hanya jika ada PDA yang menerimanya.",
      },
      {
        q: "Mengapa palindrom {wwᴿ} memerlukan PDA nondeterministik?",
        options: [
          "Karena alfabetnya lebih dari dua huruf",
          "Karena stack-nya harus kosong di awal",
          "Karena ia tidak punya state akhir",
          "Karena mesin harus “menebak” titik tengah string",
        ],
        answer: 3,
        why: "Mesin tidak tahu kapan separuh pertama selesai, jadi ia menebak titik tengah. Itu butuh nondeterminisme.",
      },
    ],
  },

  /* ───────────────────────── 6. TAKHTA PEMANFAATAN ───────────────────────── */
  {
    id: "takhta",
    index: 6,
    name: "Takhta Pemanfaatan",
    subtitle: "Dari teori ke dunia nyata",
    topic: "Pemanfaatan teori bahasa formal dan automata",
    monster: "lich",
    monsterName: "Lich Tak Terputuskan",
    monsterTaunt: "Teori hanyalah debu! Tunjukkan padaku bahwa pengetahuanmu berguna.",
    monsterHp: 5,
    artifact: "crown",
    artifactName: "Mahkota Automata",
    artifactLore: "Bertatah empat permata: regex, CFG, mesin Turing, dan state machine. Pemakainya tahu alat mana untuk masalah apa.",
    trial: "sort",
    trialName: "Pemilah Alat",
    lessons: [
      {
        title: "Peta pemanfaatan",
        blocks: [
          {
            t: "p",
            c: "Teori Bahasa Formal dan Automata bukan hanya teori. Setiap level hierarki Chomsky punya kegunaan nyata.",
          },
          {
            t: "table",
            head: ["Konsep", "Pemanfaatan nyata"],
            rows: [
              ["Regular expression dan DFA/NFA", "Pencarian teks, validasi input (email, nomor telepon), lexical analyzer pada compiler, analisis log"],
              ["CFG dan PDA", "Parser bahasa pemrograman, spesifikasi sintaks (BNF), pengolah JSON/XML/HTML, analisis sintaks kalimat"],
              ["Turing Machine dan Unrestricted Grammar", "Dasar teori komputabilitas dan kompleksitas, batas komputasi (halting problem)"],
              ["Finite State Machine", "Alur antarmuka, protokol jaringan, kontrol mesin dan lampu lalu lintas, perilaku karakter game"],
            ],
          },
        ],
      },
      {
        title: "Bidang penerapan",
        blocks: [
          {
            t: "ul",
            c: [
              "**Compiler dan interpreter**: analisis leksikal (regular/DFA), analisis sintaks (CFG/PDA), lalu semantik. Perkakas: lex/flex, yacc/bison, ANTLR.",
              "**NLP**: CFG dan *probabilistic CFG* memodelkan struktur kalimat dan grammar perintah suara.",
              "**Pengembangan perangkat lunak**: DSL, penyorotan sintaks, linter, formatter, analisis statis.",
              "**Keamanan siber**: validasi input, pola serangan dengan regex, *grammar-based fuzzing*.",
              "**Verifikasi sistem**: automata untuk *model checking*.",
              "**Bioinformatika**: regex untuk pola DNA, *stochastic CFG* untuk struktur sekunder RNA.",
              "**Basis data**: parsing kueri SQL memakai CFG.",
            ],
          },
        ],
      },
      {
        title: "Cara memanfaatkannya",
        blocks: [
          {
            t: "ul",
            c: [
              "**Kenali kompleksitas masalah.** Cukup regex, atau butuh struktur bersarang yang memerlukan parser CFG?",
              "**Pilih alat yang tepat.** Regex untuk pola datar, parser CFG untuk struktur bersarang.",
              "**Rancang grammar yang bersih.** Hindari ambiguitas agar hasil parsing konsisten.",
              "**Pahami batas komputasi.** Beberapa masalah tak dapat diputuskan algoritma apa pun, sehingga perlu pendekatan atau pembatasan masalah.",
            ],
          },
          {
            t: "note",
            kind: "warn",
            c: "Mengurai HTML bersarang dengan regex adalah kesalahan klasik: regex hanya setara kuat dengan finite automaton.",
          },
        ],
      },
      {
        title: "Ringkasan misi",
        blocks: [
          {
            t: "ul",
            c: [
              "**CFG** punya produksi A → γ dengan sisi kiri tepat satu nonterminal.",
              "CFG dibutuhkan karena **grammar reguler tak bisa mengungkapkan struktur bersarang**.",
              "CFG bekerja lewat **derivasi** dan **parse tree**. Grammar **ambigu** perlu dirapikan.",
              "**PDA** = finite automaton + stack, setara kuat dengan CFG. PDA nondeterministik lebih kuat.",
              "CFG tidak cukup untuk **aⁿbⁿcⁿ**.",
              "Dipakai luas pada **compiler, NLP, keamanan, verifikasi, bioinformatika**.",
            ],
          },
        ],
      },
    ],
    questions: [
      {
        q: "Pada tahap compiler mana CFG dan PDA dipakai?",
        options: ["Analisis sintaks", "Analisis leksikal", "Penyimpanan file", "Pengunduhan paket"],
        answer: 0,
        why: "Analisis leksikal memakai regular/DFA, analisis sintaks memakai CFG/PDA, lalu analisis semantik.",
      },
      {
        q: "Mengapa mengurai HTML bersarang dengan regex adalah kesalahan klasik?",
        options: [
          "Regex terlalu lambat untuk HTML",
          "HTML tidak punya struktur",
          "Regex hanya setara kuat dengan finite automaton, sedangkan struktur bersarang butuh CFG",
          "Regex tidak bisa membaca tanda kurung sudut",
        ],
        answer: 2,
        why: "Tag yang dibuka lalu ditutup bertingkat adalah struktur bersarang. Itu di luar kemampuan finite automaton.",
      },
      {
        q: "Bahasa mana yang BUKAN CFL?",
        options: ["{aⁿbⁿ | n ≥ 0}", "Palindrom atas {a, b}", "Kurung berpasangan", "{aⁿbⁿcⁿ | n ≥ 1}"],
        answer: 3,
        why: "Satu stack tidak cukup mencocokkan tiga kelompok huruf sekaligus. Ini dibuktikan dengan pumping lemma untuk CFL.",
      },
      {
        q: "Apa itu grammar-based fuzzing?",
        options: [
          "Mengompresi grammar menjadi CNF",
          "Membuat masukan uji otomatis berdasarkan grammar",
          "Menghapus ambiguitas dari grammar",
          "Mengubah PDA menjadi DFA",
        ],
        answer: 1,
        why: "Grammar dipakai sebagai cetakan untuk menghasilkan banyak masukan uji yang valid secara sintaks, berguna di keamanan siber.",
      },
      {
        q: "Halting problem berkaitan dengan teori apa?",
        options: ["Regular expression", "Finite state machine", "Pushdown automaton", "Turing Machine dan komputabilitas"],
        answer: 3,
        why: "Halting problem adalah contoh batas komputasi yang dipelajari lewat Turing Machine dan teori komputabilitas.",
      },
    ],
    sort: {
      categories: [
        { id: "regex", label: "Regex / DFA", hint: "Pola datar" },
        { id: "cfg", label: "CFG / PDA", hint: "Struktur bersarang" },
        { id: "tm", label: "Turing Machine", hint: "Batas komputasi" },
        { id: "fsm", label: "State Machine", hint: "Alur dan kontrol" },
      ],
      items: [
        { text: "Validasi format email dan nomor telepon", cat: "regex", why: "Pola datar tanpa nesting, cukup regex atau DFA." },
        { text: "Parser bahasa pemrograman", cat: "cfg", why: "Sintaks bahasa pemrograman memiliki struktur bersarang, dikerjakan CFG/PDA." },
        { text: "Halting problem", cat: "tm", why: "Ini batas komputasi, dasar teorinya Turing Machine." },
        { text: "Lampu lalu lintas", cat: "fsm", why: "Perubahan state tetap dengan aturan transisi: finite state machine." },
        { text: "Pengolah JSON, XML, dan HTML", cat: "cfg", why: "Tag dan kurung bersarang membutuhkan CFG/PDA." },
        { text: "Lexical analyzer pada compiler", cat: "regex", why: "Analisis leksikal memakai regular expression dan DFA." },
        { text: "Perilaku karakter pada game", cat: "fsm", why: "Karakter berpindah antar state (diam, jalan, menyerang): FSM." },
        { text: "Spesifikasi sintaks dengan BNF", cat: "cfg", why: "BNF pada dasarnya adalah notasi CFG." },
      ],
    },
  },
];

export const ROOM_BY_ID: Record<string, Room> = Object.fromEntries(ROOMS.map((r) => [r.id, r]));

export const GLOSSARY: { term: string; meaning: string }[] = [
  { term: "CFG", meaning: "Grammar Tipe 2 dengan produksi A → γ; nonterminal diganti tanpa memperhatikan konteks." },
  { term: "CFL", meaning: "Bahasa yang dapat dihasilkan oleh suatu CFG." },
  { term: "Derivasi", meaning: "Urutan penerapan aturan produksi dari S sampai string terminal." },
  { term: "Leftmost / rightmost", meaning: "Derivasi yang selalu mengganti nonterminal paling kiri / paling kanan." },
  { term: "Parse tree", meaning: "Pohon struktur derivasi; akar S, daun terminal." },
  { term: "Ambigu", meaning: "Ada string dengan lebih dari satu parse tree." },
  { term: "CNF", meaning: "Chomsky Normal Form: tiap aturan A → BC atau A → a." },
  { term: "CYK", meaning: "Algoritma keanggotaan string untuk grammar CNF dalam O(n³)." },
  { term: "PDA", meaning: "Finite automaton dengan stack; setara kuat dengan CFG." },
  { term: "LIFO", meaning: "Last in, first out: aturan akses stack." },
];
