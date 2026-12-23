import type { KanaItem, SoundRule } from '../types';

export const HIRAGANA_BASIC: KanaItem[] = [
  // Unit 1: Vokal (あ-お)
  {
    id: 'h-a', char: 'あ', romaji: 'a', script: 'hiragana', group: 'basic', row: 'a', rowLabel: 'Vokal (あ–お)', unitOrder: 1,
    pronunciationId: 'Diucapkan seperti "a" pada kata "apa", pendek dan jelas.',
    mnemonicId: 'Bentuknya mirip apel dengan tangkai silang di atas dan lengkungan besar di bawah.',
    exampleWord: { japanese: 'あさ', kana: 'あさ', romaji: 'asa', meaningId: 'pagi' },
    confusableWith: ['お', 'ぬ'],
  },
  {
    id: 'h-i', char: 'い', romaji: 'i', script: 'hiragana', group: 'basic', row: 'a', rowLabel: 'Vokal (あ–お)', unitOrder: 1,
    pronunciationId: 'Seperti "i" pada kata "ibu", bibir ditarik ringan tanpa dipanjangkan.',
    mnemonicId: 'Dua garis melengkung berdampingan seperti dua ikan (i) yang berenang sejajar.',
    exampleWord: { japanese: 'いぬ', kana: 'いぬ', romaji: 'inu', meaningId: 'anjing' },
    confusableWith: ['り', 'こ'],
  },
  {
    id: 'h-u', char: 'う', romaji: 'u', script: 'hiragana', group: 'basic', row: 'a', rowLabel: 'Vokal (あ–お)', unitOrder: 1,
    pronunciationId: 'Seperti "u" namun bibir lebih santai (tidak terlalu membulat ke depan).',
    mnemonicId: 'Seperti telinga atau huruf U yang miring dengan satu garis kecil di atasnya.',
    exampleWord: { japanese: 'うみ', kana: 'うみ', romaji: 'umi', meaningId: 'laut' },
    confusableWith: ['ら', 'つ'],
  },
  {
    id: 'h-e', char: 'え', romaji: 'e', script: 'hiragana', group: 'basic', row: 'a', rowLabel: 'Vokal (あ–お)', unitOrder: 1,
    pronunciationId: 'Seperti "e" pada kata "enak" atau "ember" (bukan e lemah pada "kelapa").',
    mnemonicId: 'Bentuknya mirip orang yang sedang berlari eksotis dengan topi miring di atas.',
    exampleWord: { japanese: 'えき', kana: 'えき', romaji: 'eki', meaningId: 'stasiun' },
    confusableWith: ['ん'],
  },
  {
    id: 'h-o', char: 'お', romaji: 'o', script: 'hiragana', group: 'basic', row: 'a', rowLabel: 'Vokal (あ–お)', unitOrder: 1,
    pronunciationId: 'Seperti "o" pada kata "obat", bulat dan mantap.',
    mnemonicId: 'Mirip huruf あ, tetapi punya lingkaran kecil di bawah dan satu titik terpisah di kanan atas ("o"-rang bermain golf).',
    exampleWord: { japanese: 'おちゃ', kana: 'おちゃ', romaji: 'ocha', meaningId: 'teh hijau' },
    confusableWith: ['あ'],
  },

  // Unit 2: Baris K (か-こ)
  {
    id: 'h-ka', char: 'か', romaji: 'ka', script: 'hiragana', group: 'basic', row: 'ka', rowLabel: 'Baris K (か–こ)', unitOrder: 2,
    pronunciationId: 'Seperti "ka" pada kata "kami".',
    mnemonicId: 'Seperti mata pisau (ka-tana) yang memotong garis tegak dengan percikan di kanan.',
    exampleWord: { japanese: 'かさ', kana: 'かさ', romaji: 'kasa', meaningId: 'payung' },
  },
  {
    id: 'h-ki', char: 'き', romaji: 'ki', script: 'hiragana', group: 'basic', row: 'ka', rowLabel: 'Baris K (か–こ)', unitOrder: 2,
    pronunciationId: 'Seperti "ki" pada kata "kita".',
    mnemonicId: 'Mirip kunci (key) kuno bergerigi dua di atas dan pegangan melengkung di bawah.',
    exampleWord: { japanese: 'きく', kana: 'きく', romaji: 'kiku', meaningId: 'mendengar / bunga krisan' },
    confusableWith: ['さ'],
    notesId: 'Pada tulisan tangan (font Klee One / Kyōkasho), goresan ke-3 dan ke-4 terpisah; pada font cetak modern sering terlihat menyambung.',
  },
  {
    id: 'h-ku', char: 'く', romaji: 'ku', script: 'hiragana', group: 'basic', row: 'ka', rowLabel: 'Baris K (か–こ)', unitOrder: 2,
    pronunciationId: 'Seperti "ku" pada kata "kuda" dengan bibir rileks.',
    mnemonicId: 'Satu goresan menyudut ke kiri seperti paruh burung ku-kuku.',
    exampleWord: { japanese: 'くつ', kana: 'くつ', romaji: 'kutsu', meaningId: 'sepatu' },
    confusableWith: ['へ'],
  },
  {
    id: 'h-ke', char: 'け', romaji: 'ke', script: 'hiragana', group: 'basic', row: 'ka', rowLabel: 'Baris K (か–こ)', unitOrder: 2,
    pronunciationId: 'Seperti "ke" pada kata "keju" (e tegas).',
    mnemonicId: 'Satu garis lengkung di kiri dan palang salib di kanan seperti tong kayu (keg).',
    exampleWord: { japanese: 'けさ', kana: 'けさ', romaji: 'kesa', meaningId: 'tadi pagi' },
    confusableWith: ['は', 'に'],
  },
  {
    id: 'h-ko', char: 'こ', romaji: 'ko', script: 'hiragana', group: 'basic', row: 'ka', rowLabel: 'Baris K (か–こ)', unitOrder: 2,
    pronunciationId: 'Seperti "ko" pada kata "kopi".',
    mnemonicId: 'Dua garis horizontal sejajar seperti dua ikan koi yang berenang berlawanan.',
    exampleWord: { japanese: 'こえ', kana: 'こえ', romaji: 'koe', meaningId: 'suara' },
    confusableWith: ['い', 'に'],
  },

  // Unit 3: Baris S (さ-そ)
  {
    id: 'h-sa', char: 'さ', romaji: 'sa', script: 'hiragana', group: 'basic', row: 'sa', rowLabel: 'Baris S (さ–そ)', unitOrder: 3,
    pronunciationId: 'Seperti "sa" pada kata "satu".',
    mnemonicId: 'Mirip き tetapi hanya memiliki satu garis palang di atas.',
    exampleWord: { japanese: 'さかな', kana: 'さかな', romaji: 'sakana', meaningId: 'ikan' },
    confusableWith: ['き', 'ち'],
    notesId: 'Seperti き, versi tulis tangan memisahkan bagian lengkungan bawah (3 goresan).',
  },
  {
    id: 'h-shi', char: 'し', romaji: 'shi', script: 'hiragana', group: 'basic', row: 'sa', rowLabel: 'Baris S (さ–そ)', unitOrder: 3,
    pronunciationId: 'Dibaca "syi" lembut (bukan "si" datar), seperti awal kata "syarat" + "i".',
    mnemonicId: 'Bentuknya seperti kail pancing atau rambut panjang ke bawah.',
    exampleWord: { japanese: 'しお', kana: 'しお', romaji: 'shio', meaningId: 'garam' },
    confusableWith: ['つ', 'く'],
  },
  {
    id: 'h-su', char: 'す', romaji: 'su', script: 'hiragana', group: 'basic', row: 'sa', rowLabel: 'Baris S (さ–そ)', unitOrder: 3,
    pronunciationId: 'Seperti "su" dengan bibir datar; di akhir kata seperti です sering terdengar sangat ringan.',
    mnemonicId: 'Garis melintang lalu turun membuat simpul melingkar seperti ayunan (swing).',
    exampleWord: { japanese: 'すし', kana: 'すし', romaji: 'sushi', meaningId: 'sushi' },
    confusableWith: ['む'],
  },
  {
    id: 'h-se', char: 'せ', romaji: 'se', script: 'hiragana', group: 'basic', row: 'sa', rowLabel: 'Baris S (さ–そ)', unitOrder: 3,
    pronunciationId: 'Seperti "se" pada kata "seni" (e tegas).',
    mnemonicId: 'Mirip wajah tersenyum dengan mulut terbuka lebar berkata "se-nang!".',
    exampleWord: { japanese: 'せかい', kana: 'せかい', romaji: 'sekai', meaningId: 'dunia' },
    confusableWith: ['さ'],
  },
  {
    id: 'h-so', char: 'そ', romaji: 'so', script: 'hiragana', group: 'basic', row: 'sa', rowLabel: 'Baris S (さ–そ)', unitOrder: 3,
    pronunciationId: 'Seperti "so" pada kata "soto".',
    mnemonicId: 'Satu goresan zig-zag di atas lalu melengkung seperti jahitan benang (sew).',
    exampleWord: { japanese: 'そら', kana: 'そら', romaji: 'sora', meaningId: 'langit' },
    confusableWith: ['ろ', 'る'],
  },

  // Unit 4: Baris T (た-と)
  {
    id: 'h-ta', char: 'た', romaji: 'ta', script: 'hiragana', group: 'basic', row: 'ta', rowLabel: 'Baris T (た–と)', unitOrder: 4,
    pronunciationId: 'Seperti "ta" pada kata "tangan".',
    mnemonicId: 'Bagian kiri mirip huruf "t" dan bagian kanan mirip huruf こ (ta-ko).',
    exampleWord: { japanese: 'たべる', kana: 'たべる', romaji: 'taberu', meaningId: 'makan' },
    confusableWith: ['に', 'な'],
  },
  {
    id: 'h-chi', char: 'ち', romaji: 'chi', script: 'hiragana', group: 'basic', row: 'ta', rowLabel: 'Baris T (た–と)', unitOrder: 4,
    pronunciationId: 'Dibaca "ci" seperti pada kata "cinta" (bukan "ti").',
    mnemonicId: 'Bentuknya mirip angka 5 dengan sedikit lengkungan ke kanan.',
    exampleWord: { japanese: 'ちず', kana: 'ちず', romaji: 'chizu', meaningId: 'peta' },
    confusableWith: ['さ', 'ら'],
  },
  {
    id: 'h-tsu', char: 'つ', romaji: 'tsu', script: 'hiragana', group: 'basic', row: 'ta', rowLabel: 'Baris T (た–と)', unitOrder: 4,
    pronunciationId: 'Gabungan cepat "t" dan "su" dalam satu ketukan (seperti akhir kata "cats" + u).',
    mnemonicId: 'Seperti ombak tsunami besar yang melengkung ke kanan.',
    exampleWord: { japanese: 'つき', kana: 'つき', romaji: 'tsuki', meaningId: 'bulan' },
    confusableWith: ['う', 'し'],
    notesId: 'Versi kecilnya (っ) disebut sokuon dan berfungsi menggandakan bunyi konsonan huruf berikutnya.',
  },
  {
    id: 'h-te', char: 'て', romaji: 'te', script: 'hiragana', group: 'basic', row: 'ta', rowLabel: 'Baris T (た–と)', unitOrder: 4,
    pronunciationId: 'Seperti "te" pada kata "teh" (e tegas).',
    mnemonicId: 'Satu goresan melengkung seperti telapak tangan (te) yang menengadah.',
    exampleWord: { japanese: 'てがみ', kana: 'てがみ', romaji: 'tegami', meaningId: 'surat' },
    confusableWith: ['そ', 'と'],
  },
  {
    id: 'h-to', char: 'と', romaji: 'to', script: 'hiragana', group: 'basic', row: 'ta', rowLabel: 'Baris T (た–と)', unitOrder: 4,
    pronunciationId: 'Seperti "to" pada kata "toko".',
    mnemonicId: 'Seperti ibu jari kaki (toe) yang tertusuk duri kecil di atasnya.',
    exampleWord: { japanese: 'ともだち', kana: 'ともだち', romaji: 'tomodachi', meaningId: 'teman' },
  },

  // Unit 5: Baris N (な-の)
  {
    id: 'h-na', char: 'な', romaji: 'na', script: 'hiragana', group: 'basic', row: 'na', rowLabel: 'Baris N (な–の)', unitOrder: 5,
    pronunciationId: 'Seperti "na" pada kata "nasi".',
    mnemonicId: 'Diawali bentuk palang seperti た, diikuti titik kanan dan simpul bawah.',
    exampleWord: { japanese: 'なまえ', kana: 'なまえ', romaji: 'namae', meaningId: 'nama' },
    confusableWith: ['た', 'は'],
  },
  {
    id: 'h-ni', char: 'に', romaji: 'ni', script: 'hiragana', group: 'basic', row: 'na', rowLabel: 'Baris N (な–の)', unitOrder: 5,
    pronunciationId: 'Seperti "ni" pada kata "nilai".',
    mnemonicId: 'Garis tegak kiri ditambah huruf こ di kanan (mirip lutut / knee).',
    exampleWord: { japanese: 'にほん', kana: 'にほん', romaji: 'nihon', meaningId: 'Jepang' },
    confusableWith: ['こ', 'た', 'け'],
  },
  {
    id: 'h-nu', char: 'ぬ', romaji: 'nu', script: 'hiragana', group: 'basic', row: 'na', rowLabel: 'Baris N (な–の)', unitOrder: 5,
    pronunciationId: 'Seperti "nu" pada kata "nusa".',
    mnemonicId: 'Mirip mi (noodle) melingkar dengan ujung berekor simpul kecil di kanan bawah.',
    exampleWord: { japanese: 'ぬの', kana: 'ぬの', romaji: 'nuno', meaningId: 'kain' },
    confusableWith: ['め', 'あ'],
  },
  {
    id: 'h-ne', char: 'ね', romaji: 'ne', script: 'hiragana', group: 'basic', row: 'na', rowLabel: 'Baris N (な–の)', unitOrder: 5,
    pronunciationId: 'Seperti "ne" pada kata "nenek" (e tegas).',
    mnemonicId: 'Punya tiang vertikal di kiri dan buntut melingkar di kanan seperti ekor kucing (ne-ko).',
    exampleWord: { japanese: 'ねこ', kana: 'ねこ', romaji: 'neko', meaningId: 'kucing' },
    confusableWith: ['れ', 'わ'],
  },
  {
    id: 'h-no', char: 'の', romaji: 'no', script: 'hiragana', group: 'basic', row: 'na', rowLabel: 'Baris N (な–の)', unitOrder: 5,
    pronunciationId: 'Seperti "no" pada kata "nomor".',
    mnemonicId: 'Satu goresan melingkar mirip rambu larangan "No".',
    exampleWord: { japanese: 'のむ', kana: 'のむ', romaji: 'nomu', meaningId: 'minum' },
    confusableWith: ['め'],
  },

  // Unit 6: Baris H (は-ほ)
  {
    id: 'h-ha', char: 'は', romaji: 'ha', script: 'hiragana', group: 'basic', row: 'ha', rowLabel: 'Baris H (は–ほ)', unitOrder: 6,
    pronunciationId: 'Seperti "ha" pada kata "hari". Catatan: saat menjadi partikel topik, dibaca "wa".',
    mnemonicId: 'Satu garis lurus di kiri, satu palang dan simpul di kanan — ingat "ha-nya satu palang".',
    exampleWord: { japanese: 'はな', kana: 'はな', romaji: 'hana', meaningId: 'bunga / hidung' },
    confusableWith: ['ほ', 'け', 'ま'],
    notesId: 'Jika digunakan sebagai partikel penanda topik kalimat (mis. わたしは), は dibaca "wa".',
  },
  {
    id: 'h-hi', char: 'ひ', romaji: 'hi', script: 'hiragana', group: 'basic', row: 'ha', rowLabel: 'Baris H (は–ほ)', unitOrder: 6,
    pronunciationId: 'Seperti "hi" pada kata "hijau", dengan hembusan lembut.',
    mnemonicId: 'Satu goresan berbentuk mulut lebar yang sedang tertawa "hi-hi-hi!".',
    exampleWord: { japanese: 'ひと', kana: 'ひと', romaji: 'hito', meaningId: 'orang' },
  },
  {
    id: 'h-fu', char: 'ふ', romaji: 'fu', script: 'hiragana', group: 'basic', row: 'ha', rowLabel: 'Baris H (は–ほ)', unitOrder: 6,
    pronunciationId: 'Di antara "hu" dan "fu": hembuskan udara lembut lewat kedua bibir yang hampir rapat (tanpa menggigit bibir bawah).',
    mnemonicId: 'Empat goresan yang menyerupai puncak Gunung Fuji dengan awan di kiri dan kanan.',
    exampleWord: { japanese: 'ふゆ', kana: 'ふゆ', romaji: 'fuyu', meaningId: 'musim dingin' },
  },
  {
    id: 'h-he', char: 'へ', romaji: 'he', script: 'hiragana', group: 'basic', row: 'ha', rowLabel: 'Baris H (は–ほ)', unitOrder: 6,
    pronunciationId: 'Seperti "he" pada kata "hemat". Saat menjadi partikel arah, dibaca "e".',
    mnemonicId: 'Seperti atap rumah atau gunung rendah (bentuknya hampir identik dengan Katakana ヘ).',
    exampleWord: { japanese: 'へや', kana: 'へや', romaji: 'heya', meaningId: 'kamar' },
    confusableWith: ['く'],
    notesId: 'Jika digunakan sebagai partikel penunjuk arah tujuan (mis. にほんへ), へ dibaca "e".',
  },
  {
    id: 'h-ho', char: 'ほ', romaji: 'ho', script: 'hiragana', group: 'basic', row: 'ha', rowLabel: 'Baris H (は–ほ)', unitOrder: 6,
    pronunciationId: 'Seperti "ho" pada kata "hotel".',
    mnemonicId: 'Mirip は, tetapi punya DUA palang horizontal di sisi kanan dan garis vertikal tidak menembus atas.',
    exampleWord: { japanese: 'ほん', kana: 'ほん', romaji: 'hon', meaningId: 'buku' },
    confusableWith: ['は', 'ま'],
  },

  // Unit 7: Baris M (ま-も)
  {
    id: 'h-ma', char: 'ま', romaji: 'ma', script: 'hiragana', group: 'basic', row: 'ma', rowLabel: 'Baris M (ま–も)', unitOrder: 7,
    pronunciationId: 'Seperti "ma" pada kata "mata".',
    mnemonicId: 'Dua garis datar ditembus satu tiang vertikal sampai ke atas dan bersimpul di bawah (ma-ma memakai topi).',
    exampleWord: { japanese: 'まど', kana: 'まど', romaji: 'mado', meaningId: 'jendela' },
    confusableWith: ['ほ', 'は', 'よ'],
  },
  {
    id: 'h-mi', char: 'み', romaji: 'mi', script: 'hiragana', group: 'basic', row: 'ma', rowLabel: 'Baris M (ま–も)', unitOrder: 7,
    pronunciationId: 'Seperti "mi" pada kata "minum".',
    mnemonicId: 'Bentuknya mirip angka 21 yang ditulis bersambung dengan satu garis pemotong di kanan.',
    exampleWord: { japanese: 'みず', kana: 'みず', romaji: 'mizu', meaningId: 'air' },
  },
  {
    id: 'h-mu', char: 'む', romaji: 'mu', script: 'hiragana', group: 'basic', row: 'ma', rowLabel: 'Baris M (ま–も)', unitOrder: 7,
    pronunciationId: 'Seperti "mu" pada kata "muda".',
    mnemonicId: 'Mirip wajah sapi yang berbunyi "muu" dengan satu tanda kecil di kanan atas.',
    exampleWord: { japanese: 'むら', kana: 'むら', romaji: 'mura', meaningId: 'desa' },
    confusableWith: ['す'],
  },
  {
    id: 'h-me', char: 'め', romaji: 'me', script: 'hiragana', group: 'basic', row: 'ma', rowLabel: 'Baris M (ま–も)', unitOrder: 7,
    pronunciationId: 'Seperti "me" pada kata "meja" (e tegas).',
    mnemonicId: 'Mirip ぬ tetapi TANPA simpul buntut di kanan bawah — berbentuk seperti mata (me).',
    exampleWord: { japanese: 'めがね', kana: 'めがね', romaji: 'megane', meaningId: 'kacamata' },
    confusableWith: ['ぬ', 'の'],
  },
  {
    id: 'h-mo', char: 'も', romaji: 'mo', script: 'hiragana', group: 'basic', row: 'ma', rowLabel: 'Baris M (ま–も)', unitOrder: 7,
    pronunciationId: 'Seperti "mo" pada kata "mobil".',
    mnemonicId: 'Seperti kail pancing (し) yang memiliki dua garis umpan agar dapat lebih banyak (more).',
    exampleWord: { japanese: 'もり', kana: 'もり', romaji: 'mori', meaningId: 'hutan' },
    confusableWith: ['し'],
  },

  // Unit 8: Baris Y (や・ゆ・よ)
  {
    id: 'h-ya', char: 'や', romaji: 'ya', script: 'hiragana', group: 'basic', row: 'ya', rowLabel: 'Baris Y (や–よ)', unitOrder: 8,
    pronunciationId: 'Seperti "ya" pada kata "yakin".',
    mnemonicId: 'Lengkungan menyerupai kepala yak bertanduk dengan garis miring ke bawah.',
    exampleWord: { japanese: 'やま', kana: 'やま', romaji: 'yama', meaningId: 'gunung' },
  },
  {
    id: 'h-yu', char: 'ゆ', romaji: 'yu', script: 'hiragana', group: 'basic', row: 'ya', rowLabel: 'Baris Y (や–よ)', unitOrder: 8,
    pronunciationId: 'Seperti "yu" pada kata "yuran".',
    mnemonicId: 'Seperti ikan kecil yang berputar dengan satu garis vertikal di tengah (lambang pemandian air panas ゆ).',
    exampleWord: { japanese: 'ゆき', kana: 'ゆき', romaji: 'yuki', meaningId: 'salju' },
  },
  {
    id: 'h-yo', char: 'よ', romaji: 'yo', script: 'hiragana', group: 'basic', row: 'ya', rowLabel: 'Baris Y (や–よ)', unitOrder: 8,
    pronunciationId: 'Seperti "yo" pada kata "yoga".',
    mnemonicId: 'Garis pendek kanan lalu turun melingkar seperti mainan yo-yo.',
    exampleWord: { japanese: 'よる', kana: 'よる', romaji: 'yoru', meaningId: 'malam' },
    confusableWith: ['ま'],
  },

  // Unit 9: Baris R (ら-ろ)
  {
    id: 'h-ra', char: 'ら', romaji: 'ra', script: 'hiragana', group: 'basic', row: 'ra', rowLabel: 'Baris R (ら–ろ)', unitOrder: 9,
    pronunciationId: 'Bunyi "r" Jepang diucapkan dengan satu ketukan ringan ujung lidah di belakang gigi atas (di antara r lembut dan l).',
    mnemonicId: 'Mirip angka 5 kecil atau kelinci (rabbit) yang duduk membungkuk.',
    exampleWord: { japanese: 'らいねん', kana: 'らいねん', romaji: 'rainen', meaningId: 'tahun depan' },
    confusableWith: ['う', 'ち'],
  },
  {
    id: 'h-ri', char: 'り', romaji: 'ri', script: 'hiragana', group: 'basic', row: 'ra', rowLabel: 'Baris R (ら–ろ)', unitOrder: 9,
    pronunciationId: 'Ketukan lidah ringan "ri/li".',
    mnemonicId: 'Dua garis vertikal sejajar — garis kanan lebih panjang melengkung seperti aliran sungai (river).',
    exampleWord: { japanese: 'りんご', kana: 'りんご', romaji: 'ringo', meaningId: 'apel' },
    confusableWith: ['い'],
  },
  {
    id: 'h-ru', char: 'る', romaji: 'ru', script: 'hiragana', group: 'basic', row: 'ra', rowLabel: 'Baris R (ら–ろ)', unitOrder: 9,
    pronunciationId: 'Ketukan lidah ringan "ru/lu" dengan bibir santai.',
    mnemonicId: 'Mirip angka 3 yang punya bulatan kecil di ujung bawah ("ru-by" di tangan).',
    exampleWord: { japanese: 'るす', kana: 'るす', romaji: 'rusu', meaningId: 'tidak ada di rumah' },
    confusableWith: ['ろ', 'そ'],
  },
  {
    id: 'h-re', char: 'れ', romaji: 're', script: 'hiragana', group: 'basic', row: 'ra', rowLabel: 'Baris R (ら–ろ)', unitOrder: 9,
    pronunciationId: 'Ketukan lidah ringan "re/le" (e tegas).',
    mnemonicId: 'Mirip わ dan ね, tetapi ujung kanannya menendang keluar ke kanan bawah ("re-lax" bersandar).',
    exampleWord: { japanese: 'れきし', kana: 'れきし', romaji: 'rekishi', meaningId: 'sejarah' },
    confusableWith: ['わ', 'ね'],
  },
  {
    id: 'h-ro', char: 'ろ', romaji: 'ro', script: 'hiragana', group: 'basic', row: 'ra', rowLabel: 'Baris R (ら–ろ)', unitOrder: 9,
    pronunciationId: 'Ketukan lidah ringan "ro/lo".',
    mnemonicId: 'Seperti る tetapi TANPA bulatan di bawah — persis angka 3 polos.',
    exampleWord: { japanese: 'ろく', kana: 'ろく', romaji: 'roku', meaningId: 'enam (6)' },
    confusableWith: ['る', 'そ'],
  },

  // Unit 10: Baris W & N (わ・を・ん)
  {
    id: 'h-wa', char: 'わ', romaji: 'wa', script: 'hiragana', group: 'basic', row: 'wa', rowLabel: 'Baris W & N (わ–ん)', unitOrder: 10,
    pronunciationId: 'Seperti "wa" pada kata "waktu", bibir ringan.',
    mnemonicId: 'Mirip れ dan ね, tetapi sisi kanannya melengkung masuk bulat seperti punggung angsa (swan / wa).',
    exampleWord: { japanese: 'わたし', kana: 'わたし', romaji: 'watashi', meaningId: 'saya' },
    confusableWith: ['れ', 'ね'],
  },
  {
    id: 'h-wo', char: 'を', romaji: 'o', script: 'hiragana', group: 'basic', row: 'wa', rowLabel: 'Baris W & N (わ–ん)', unitOrder: 10,
    pronunciationId: 'Dalam bahasa Jepang modern diucapkan "o" (sama seperti お); diketik "wo" pada keyboard romaji.',
    mnemonicId: 'Seperti orang yang melompat ke lubang air sambil berteriak "wo-ah!".',
    exampleWord: { japanese: 'みずをのむ', kana: 'みずをのむ', romaji: 'mizu o nomu', meaningId: 'minum air (partikel objek)' },
    notesId: 'Hanya digunakan sebagai partikel penanda objek langsung dalam kalimat modern.',
  },
  {
    id: 'h-n', char: 'ん', romaji: 'n', script: 'hiragana', group: 'basic', row: 'wa', rowLabel: 'Baris W & N (わ–ん)', unitOrder: 10,
    pronunciationId: 'Satu-satunya konsonan berdiri sendiri yang mendapat 1 ketukan penuh (mora). Sebelum b/p/m terdengar seperti "m".',
    mnemonicId: 'Bentuknya persis huruf kecil "h" atau "n" sambung tulisan tangan.',
    exampleWord: { japanese: 'にほんご', kana: 'にほんご', romaji: 'nihongo', meaningId: 'bahasa Jepang' },
    confusableWith: ['え'],
    notesId: 'Tidak pernah berada di awal kata bahasa Jepang asli; selalu di tengah atau akhir kata.',
  },
];

export const HIRAGANA_DAKUTEN: KanaItem[] = [
  // Ga-row
  { id: 'h-ga', char: 'が', romaji: 'ga', script: 'hiragana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (が–ご)', unitOrder: 11, pronunciationId: 'か + dakuten (゛) → bunyi "ga" (seperti "garam").', mnemonicId: 'か (ka) diberi tanda kutip ganda (dakuten) menjadi bersuara "ga".', exampleWord: { japanese: 'がくせい', kana: 'がくせい', romaji: 'gakusei', meaningId: 'pelajar / mahasiswa' } },
  { id: 'h-gi', char: 'ぎ', romaji: 'gi', script: 'hiragana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (が–ご)', unitOrder: 11, pronunciationId: 'き + dakuten → "gi" (seperti "gigi").', mnemonicId: 'き (ki) + ゛ → gi.', exampleWord: { japanese: 'ぎんこう', kana: 'ぎんこう', romaji: 'ginkō', meaningId: 'bank' } },
  { id: 'h-gu', char: 'ぐ', romaji: 'gu', script: 'hiragana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (が–ご)', unitOrder: 11, pronunciationId: 'く + dakuten → "gu" (seperti "guru").', mnemonicId: 'く (ku) + ゛ → gu.', exampleWord: { japanese: 'ぐあい', kana: 'ぐあい', romaji: 'guai', meaningId: 'kondisi tubuh' } },
  { id: 'h-ge', char: 'げ', romaji: 'ge', script: 'hiragana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (が–ご)', unitOrder: 11, pronunciationId: 'け + dakuten → "ge" (e tegas).', mnemonicId: 'け (ke) + ゛ → ge.', exampleWord: { japanese: 'げんき', kana: 'げんき', romaji: 'genki', meaningId: 'sehat / bersemangat' } },
  { id: 'h-go', char: 'ご', romaji: 'go', script: 'hiragana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (が–ご)', unitOrder: 11, pronunciationId: 'こ + dakuten → "go" (seperti "goreng").', mnemonicId: 'こ (ko) + ゛ → go.', exampleWord: { japanese: 'ごはん', kana: 'ごはん', romaji: 'gohan', meaningId: 'nasi / makanan' } },

  // Za-row
  { id: 'h-za', char: 'ざ', romaji: 'za', script: 'hiragana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ざ–ぞ)', unitOrder: 12, pronunciationId: 'さ + dakuten → "za" dengan getaran ringan.', mnemonicId: 'さ (sa) + ゛ → za.', exampleWord: { japanese: 'ざっし', kana: 'ざっし', romaji: 'zasshi', meaningId: 'majalah' } },
  { id: 'h-ji', char: 'じ', romaji: 'ji', script: 'hiragana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ざ–ぞ)', unitOrder: 12, pronunciationId: 'し + dakuten → dibaca "ji" seperti "jika" (bukan "zi").', mnemonicId: 'し (shi) + ゛ → ji (paling umum dipakai untuk bunyi ji).', exampleWord: { japanese: 'じかん', kana: 'じかん', romaji: 'jikan', meaningId: 'waktu' } },
  { id: 'h-zu', char: 'ず', romaji: 'zu', script: 'hiragana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ざ–ぞ)', unitOrder: 12, pronunciationId: 'す + dakuten → "zu" (suara z lembut).', mnemonicId: 'す (su) + ゛ → zu (paling umum dipakai untuk bunyi zu).', exampleWord: { japanese: 'ちず', kana: 'ちず', romaji: 'chizu', meaningId: 'peta' } },
  { id: 'h-ze', char: 'ぜ', romaji: 'ze', script: 'hiragana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ざ–ぞ)', unitOrder: 12, pronunciationId: 'せ + dakuten → "ze".', mnemonicId: 'せ (se) + ゛ → ze.', exampleWord: { japanese: 'ぜろ', kana: 'ぜろ', romaji: 'zero', meaningId: 'nol' } },
  { id: 'h-zo', char: 'ぞ', romaji: 'zo', script: 'hiragana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ざ–ぞ)', unitOrder: 12, pronunciationId: 'そ + dakuten → "zo".', mnemonicId: 'そ (so) + ゛ → zo.', exampleWord: { japanese: 'かぞく', kana: 'かぞく', romaji: 'kazoku', meaningId: 'keluarga' } },

  // Da-row
  { id: 'h-da', char: 'だ', romaji: 'da', script: 'hiragana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (だ–ど)', unitOrder: 13, pronunciationId: 'た + dakuten → "da" (seperti "datang").', mnemonicId: 'た (ta) + ゛ → da.', exampleWord: { japanese: 'だいがく', kana: 'だいがく', romaji: 'daigaku', meaningId: 'universitas' } },
  { id: 'h-di', char: 'ぢ', romaji: 'ji (di)', script: 'hiragana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (だ–ど)', unitOrder: 13, pronunciationId: 'ち + dakuten → diucapkan sama dengan じ ("ji"); jarang muncul (biasanya pada kata majemuk dari ち).', mnemonicId: 'ち (chi) + ゛ → ぢ (ketik "di" pada keyboard romaji).', exampleWord: { japanese: 'はなぢ', kana: 'はなぢ', romaji: 'hanaji', meaningId: 'mimisan' }, notesId: 'Dalam bahasa Jepang standar modern, ぢ berbunyi sama dengan じ, tetapi hanya dipakai pada kata tertentu.' },
  { id: 'h-du', char: 'づ', romaji: 'zu (du)', script: 'hiragana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (だ–ど)', unitOrder: 13, pronunciationId: 'つ + dakuten → diucapkan sama dengan ず ("zu"); dipakai pada kata turunan dari つ.', mnemonicId: 'つ (tsu) + ゛ → づ (ketik "du" pada keyboard romaji).', exampleWord: { japanese: 'つづく', kana: 'つづく', romaji: 'tsuzuku', meaningId: 'berlanjut' }, notesId: 'Muncul saat kata dasar berhuruf つ mengalami pengulangan atau rendaku (seperti つづく).' },
  { id: 'h-de', char: 'で', romaji: 'de', script: 'hiragana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (だ–ど)', unitOrder: 13, pronunciationId: 'て + dakuten → "de" (seperti "desa").', mnemonicId: 'て (te) + ゛ → de.', exampleWord: { japanese: 'でんしゃ', kana: 'でんしゃ', romaji: 'densha', meaningId: 'kereta listrik' } },
  { id: 'h-do', char: 'ど', romaji: 'do', script: 'hiragana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (だ–ど)', unitOrder: 13, pronunciationId: 'と + dakuten → "do" (seperti "doa").', mnemonicId: 'と (to) + ゛ → do.', exampleWord: { japanese: 'どこ', kana: 'どこ', romaji: 'doko', meaningId: 'di mana' } },

  // Ba-row
  { id: 'h-ba', char: 'ば', romaji: 'ba', script: 'hiragana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (ば–ぼ)', unitOrder: 14, pronunciationId: 'は + dakuten → "ba".', mnemonicId: 'は (ha) + ゛ → ba.', exampleWord: { japanese: 'かばん', kana: 'かばん', romaji: 'kaban', meaningId: 'tas' } },
  { id: 'h-bi', char: 'び', romaji: 'bi', script: 'hiragana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (ば–ぼ)', unitOrder: 14, pronunciationId: 'ひ + dakuten → "bi".', mnemonicId: 'ひ (hi) + ゛ → bi.', exampleWord: { japanese: 'びょういん', kana: 'びょういん', romaji: 'byōin', meaningId: 'rumah sakit' } },
  { id: 'h-bu', char: 'ぶ', romaji: 'bu', script: 'hiragana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (ば–ぼ)', unitOrder: 14, pronunciationId: 'ふ + dakuten → "bu".', mnemonicId: 'ふ (fu) + ゛ → bu.', exampleWord: { japanese: 'しんぶん', kana: 'しんぶん', romaji: 'shinbun', meaningId: 'koran' } },
  { id: 'h-be', char: 'べ', romaji: 'be', script: 'hiragana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (ば–ぼ)', unitOrder: 14, pronunciationId: 'へ + dakuten → "be".', mnemonicId: 'へ (he) + ゛ → be.', exampleWord: { japanese: 'べんきょう', kana: 'べんきょう', romaji: 'benkyō', meaningId: 'belajar' } },
  { id: 'h-bo', char: 'ぼ', romaji: 'bo', script: 'hiragana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (ば–ぼ)', unitOrder: 14, pronunciationId: 'ほ + dakuten → "bo".', mnemonicId: 'ほ (ho) + ゛ → bo.', exampleWord: { japanese: 'ぼうし', kana: 'ぼうし', romaji: 'bōshi', meaningId: 'topi' } },

  // Pa-row (Handakuten)
  { id: 'h-pa', char: 'ぱ', romaji: 'pa', script: 'hiragana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (ぱ–ぽ)', unitOrder: 15, pronunciationId: 'は + handakuten (゜ lingkaran kecil) → "pa".', mnemonicId: 'Lingkaran kecil (maru / ゜) hanya berlaku pada baris H → berubah menjadi P.', exampleWord: { japanese: 'しんぱい', kana: 'しんぱい', romaji: 'shinpai', meaningId: 'khawatir' } },
  { id: 'h-pi', char: 'ぴ', romaji: 'pi', script: 'hiragana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (ぱ–ぽ)', unitOrder: 15, pronunciationId: 'ひ + handakuten → "pi".', mnemonicId: 'ひ (hi) + ゜ → pi.', exampleWord: { japanese: 'えんぴつ', kana: 'えんぴつ', romaji: 'enpitsu', meaningId: 'pensil' } },
  { id: 'h-pu', char: 'ぷ', romaji: 'pu', script: 'hiragana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (ぱ–ぽ)', unitOrder: 15, pronunciationId: 'ふ + handakuten → "pu".', mnemonicId: 'ふ (fu) + ゜ → pu.', exampleWord: { japanese: 'きっぷ', kana: 'きっぷ', romaji: 'kippu', meaningId: 'tiket' } },
  { id: 'h-pe', char: 'ぺ', romaji: 'pe', script: 'hiragana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (ぱ–ぽ)', unitOrder: 15, pronunciationId: 'へ + handakuten → "pe".', mnemonicId: 'へ (he) + ゜ → pe.', exampleWord: { japanese: 'ぺこぺこ', kana: 'ぺこぺこ', romaji: 'pekopeko', meaningId: 'sangat lapar (onomatope)' } },
  { id: 'h-po', char: 'ぽ', romaji: 'po', script: 'hiragana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (ぱ–ぽ)', unitOrder: 15, pronunciationId: 'ほ + handakuten → "po".', mnemonicId: 'ほ (ho) + ゜ → po.', exampleWord: { japanese: 'さんぽ', kana: 'さんぽ', romaji: 'sanpo', meaningId: 'jalan-jalan santai' } },
];

export const HIRAGANA_YOUON: KanaItem[] = [
  { id: 'h-kya', char: 'きゃ', romaji: 'kya', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon K (きゃ–きょ)', unitOrder: 16, pronunciationId: 'き + ゃ kecil diucapkan menyatu dalam 1 ketukan: "kya".', mnemonicId: 'Perhatikan ゃ kecil di kanan bawah — bukan "ki-ya".', exampleWord: { japanese: 'おきゃくさん', kana: 'おきゃくさん', romaji: 'okyakusan', meaningId: 'tamu / pelanggan' } },
  { id: 'h-kyu', char: 'きゅ', romaji: 'kyu', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon K (きゃ–きょ)', unitOrder: 16, pronunciationId: 'き + ゅ kecil menyatu: "kyu".', mnemonicId: '1 ketukan cepat: kyu.', exampleWord: { japanese: 'きゅう', kana: 'きゅう', romaji: 'kyū', meaningId: 'sembilan (9)' } },
  { id: 'h-kyo', char: 'きょ', romaji: 'kyo', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon K (きゃ–きょ)', unitOrder: 16, pronunciationId: 'き + ょ kecil menyatu: "kyo".', mnemonicId: '1 ketukan cepat: kyo.', exampleWord: { japanese: 'きょう', kana: 'きょう', romaji: 'kyō', meaningId: 'hari ini' } },

  { id: 'h-sha', char: 'しゃ', romaji: 'sha', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon S (しゃ–しょ)', unitOrder: 16, pronunciationId: 'し + ゃ kecil → "sya" (1 ketukan).', mnemonicId: 'Sangat sering dipakai (しゃしん, かいしゃ).', exampleWord: { japanese: 'しゃしん', kana: 'しゃしん', romaji: 'shashin', meaningId: 'foto' } },
  { id: 'h-shu', char: 'しゅ', romaji: 'shu', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon S (しゃ–しょ)', unitOrder: 16, pronunciationId: 'し + ゅ kecil → "syu".', mnemonicId: '1 ketukan cepat: syu.', exampleWord: { japanese: 'しゅみ', kana: 'しゅみ', romaji: 'shumi', meaningId: 'hobi' } },
  { id: 'h-sho', char: 'しょ', romaji: 'sho', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon S (しゃ–しょ)', unitOrder: 16, pronunciationId: 'し + ょ kecil → "syo".', mnemonicId: '1 ketukan cepat: syo.', exampleWord: { japanese: 'しょくじ', kana: 'しょくじ', romaji: 'shokuji', meaningId: 'makan / hidangan' } },

  { id: 'h-cha', char: 'ちゃ', romaji: 'cha', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon T (ちゃ–ちょ)', unitOrder: 16, pronunciationId: 'ち + ゃ kecil → "ca" (seperti "cangkir").', mnemonicId: 'Ingat kata おちゃ (teh).', exampleWord: { japanese: 'おちゃ', kana: 'おちゃ', romaji: 'ocha', meaningId: 'teh' } },
  { id: 'h-chu', char: 'ちゅ', romaji: 'chu', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon T (ちゃ–ちょ)', unitOrder: 16, pronunciationId: 'ち + ゅ kecil → "cu".', mnemonicId: '1 ketukan cepat: cu.', exampleWord: { japanese: 'ちゅうい', kana: 'ちゅうい', romaji: 'chūi', meaningId: 'perhatian / hati-hati' } },
  { id: 'h-cho', char: 'ちょ', romaji: 'cho', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon T (ちゃ–ちょ)', unitOrder: 16, pronunciationId: 'ち + ょ kecil → "co".', mnemonicId: 'Ingat ちょっと (sebentar / sedikit).', exampleWord: { japanese: 'ちょっと', kana: 'ちょっと', romaji: 'chotto', meaningId: 'sedikit / sebentar' } },

  { id: 'h-nya', char: 'にゃ', romaji: 'nya', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon N (にゃ–にょ)', unitOrder: 16, pronunciationId: 'に + ゃ kecil → "nya".', mnemonicId: 'Suara kucing Jepang: にゃー (nyā).', exampleWord: { japanese: 'こんにゃく', kana: 'こんにゃく', romaji: 'konnyaku', meaningId: 'konyaku (makanan)' } },
  { id: 'h-nyu', char: 'にゅ', romaji: 'nyu', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon N (にゃ–にょ)', unitOrder: 16, pronunciationId: 'に + ゅ kecil → "nyu".', mnemonicId: 'Sering pada kata ぎゅうにゅう (susu).', exampleWord: { japanese: 'ぎゅうにゅう', kana: 'ぎゅうにゅう', romaji: 'gyūnyū', meaningId: 'susu sapi' } },
  { id: 'h-nyo', char: 'にょ', romaji: 'nyo', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon N (にゃ–にょ)', unitOrder: 16, pronunciationId: 'に + ょ kecil → "nyo".', mnemonicId: '1 ketukan: nyo.', exampleWord: { japanese: 'にょうぼう', kana: 'にょうぼう', romaji: 'nyōbō', meaningId: 'istri (istilah tradisional)' } },

  { id: 'h-hya', char: 'ひゃ', romaji: 'hya', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon H (ひゃ–ひょ)', unitOrder: 16, pronunciationId: 'ひ + ゃ kecil → "hya".', mnemonicId: 'Ingat angka ひゃく (100).', exampleWord: { japanese: 'ひゃく', kana: 'ひゃく', romaji: 'hyaku', meaningId: 'seratus (100)' } },
  { id: 'h-hyu', char: 'ひゅ', romaji: 'hyu', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon H (ひゃ–ひょ)', unitOrder: 16, pronunciationId: 'ひ + ゅ kecil → "hyu".', mnemonicId: '1 ketukan: hyu.', exampleWord: { japanese: 'ひゅうが', kana: 'ひゅうが', romaji: 'hyūga', meaningId: 'tempat cerah / nama tempat' } },
  { id: 'h-hyo', char: 'ひょ', romaji: 'hyo', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon H (ひゃ–ひょ)', unitOrder: 16, pronunciationId: 'ひ + ょ kecil → "hyo".', mnemonicId: '1 ketukan: hyo.', exampleWord: { japanese: 'ひょう', kana: 'ひょう', romaji: 'hyō', meaningId: 'tabel / bagan' } },

  { id: 'h-mya', char: 'みゃ', romaji: 'mya', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon M (みゃ–みょ)', unitOrder: 16, pronunciationId: 'み + ゃ kecil → "mya".', mnemonicId: '1 ketukan: mya.', exampleWord: { japanese: 'みゃく', kana: 'みゃく', romaji: 'myaku', meaningId: 'denyut nadi' } },
  { id: 'h-myu', char: 'みゅ', romaji: 'myu', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon M (みゃ–みょ)', unitOrder: 16, pronunciationId: 'み + ゅ kecil → "myu".', mnemonicId: '1 ketukan: myu.', exampleWord: { japanese: 'みゅーじっく', kana: 'みゅーじっく', romaji: 'myūjikku', meaningId: 'musik (lazimnya Katakana)' } },
  { id: 'h-myo', char: 'みょ', romaji: 'myo', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon M (みゃ–みょ)', unitOrder: 16, pronunciationId: 'み + ょ kecil → "myo".', mnemonicId: 'Ingat みょうじ (nama keluarga / marga).', exampleWord: { japanese: 'みょうじ', kana: 'みょうじ', romaji: 'myōji', meaningId: 'nama keluarga' } },

  { id: 'h-rya', char: 'りゃ', romaji: 'rya', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon R (りゃ–りょ)', unitOrder: 16, pronunciationId: 'り + ゃ kecil → "rya".', mnemonicId: '1 ketukan ringan: rya.', exampleWord: { japanese: 'りゃくご', kana: 'りゃくご', romaji: 'ryakugo', meaningId: 'singkatan kata' } },
  { id: 'h-ryu', char: 'りゅ', romaji: 'ryu', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon R (りゃ–りょ)', unitOrder: 16, pronunciationId: 'り + ゅ kecil → "ryu".', mnemonicId: 'Ingat りゅうがくせい (mahasiswa asing).', exampleWord: { japanese: 'りゅうがくせい', kana: 'りゅうがくせい', romaji: 'ryūgakusei', meaningId: 'mahasiswa internasional' } },
  { id: 'h-ryo', char: 'りょ', romaji: 'ryo', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon R (りゃ–りょ)', unitOrder: 16, pronunciationId: 'り + ょ kecil → "ryo".', mnemonicId: 'Ingat りょこう (perjalanan / wisata).', exampleWord: { japanese: 'りょこう', kana: 'りょこう', romaji: 'ryokō', meaningId: 'perjalanan / wisata' } },

  { id: 'h-gya', char: 'ぎゃ', romaji: 'gya', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'ぎ + ゃ kecil → "gya".', mnemonicId: '1 ketukan: gya.', exampleWord: { japanese: 'ぎゃく', kana: 'ぎゃく', romaji: 'gyaku', meaningId: 'sebaliknya / kebalikan' } },
  { id: 'h-gyu', char: 'ぎゅ', romaji: 'gyu', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'ぎ + ゅ kecil → "gyu".', mnemonicId: 'Ingat ぎゅうにく (daging sapi).', exampleWord: { japanese: 'ぎゅうにく', kana: 'ぎゅうにく', romaji: 'gyūniku', meaningId: 'daging sapi' } },
  { id: 'h-gyo', char: 'ぎょ', romaji: 'gyo', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'ぎ + ょ kecil → "gyo".', mnemonicId: 'Ingat ぎょうざ (gyoza).', exampleWord: { japanese: 'ぎょうざ', kana: 'ぎょうざ', romaji: 'gyōza', meaningId: 'pangsit gyoza' } },

  { id: 'h-ja', char: 'じゃ', romaji: 'ja', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'じ + ゃ kecil → "ja".', mnemonicId: 'Ingat じゃあね (sampai jumpa).', exampleWord: { japanese: 'じゃあね', kana: 'じゃあね', romaji: 'jā ne', meaningId: 'sampai jumpa (akrab)' } },
  { id: 'h-ju', char: 'じゅ', romaji: 'ju', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'じ + ゅ kecil → "ju".', mnemonicId: 'Ingat じゅう (10) atau じゅぎょう (pelajaran).', exampleWord: { japanese: 'じゅぎょう', kana: 'じゅぎょう', romaji: 'jugyō', meaningId: 'kelas / kuliah' } },
  { id: 'h-jo', char: 'じょ', romaji: 'jo', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'じ + ょ kecil → "jo".', mnemonicId: 'Ingat じょうず (mahir / pandai).', exampleWord: { japanese: 'じょうず', kana: 'じょうず', romaji: 'jōzu', meaningId: 'mahir / pandai' } },

  { id: 'h-bya', char: 'びゃ', romaji: 'bya', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'び + ゃ kecil → "bya".', mnemonicId: 'Ingat さんびゃく (300).', exampleWord: { japanese: 'さんびゃく', kana: 'さんびゃく', romaji: 'sanbyaku', meaningId: 'tiga ratus (300)' } },
  { id: 'h-byu', char: 'びゅ', romaji: 'byu', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'び + ゅ kecil → "byu".', mnemonicId: '1 ketukan: byu.', exampleWord: { japanese: 'びゅうびゅう', kana: 'びゅうびゅう', romaji: 'byūbyū', meaningId: 'suara angin bertiup kencang' } },
  { id: 'h-byo', char: 'びょ', romaji: 'byo', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'び + ょ kecil → "byo".', mnemonicId: 'Ingat びょういん (rumah sakit).', exampleWord: { japanese: 'びょういん', kana: 'びょういん', romaji: 'byōin', meaningId: 'rumah sakit' } },

  { id: 'h-pya', char: 'ぴゃ', romaji: 'pya', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'ぴ + ゃ kecil → "pya".', mnemonicId: 'Ingat ろっぴゃく (600).', exampleWord: { japanese: 'ろっぴゃく', kana: 'ろっぴゃく', romaji: 'roppyaku', meaningId: 'enam ratus (600)' } },
  { id: 'h-pyu', char: 'ぴゅ', romaji: 'pyu', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'ぴ + ゅ kecil → "pyu".', mnemonicId: '1 ketukan: pyu.', exampleWord: { japanese: 'ぴゅう', kana: 'ぴゅう', romaji: 'pyū', meaningId: 'suara desingan angin' } },
  { id: 'h-pyo', char: 'ぴょ', romaji: 'pyo', script: 'hiragana', group: 'youon', row: 'youon', rowLabel: 'Youon G/J/B/P', unitOrder: 16, pronunciationId: 'ぴ + ょ kecil → "pyo".', mnemonicId: 'Ingat はっぴょう (presentasi / pengumuman).', exampleWord: { japanese: 'はっぴょう', kana: 'はっぴょう', romaji: 'happyō', meaningId: 'presentasi / pengumuman' } },
];

export const ALL_HIRAGANA: KanaItem[] = [
  ...HIRAGANA_BASIC,
  ...HIRAGANA_DAKUTEN,
  ...HIRAGANA_YOUON,
];

export const HIRAGANA_SOUND_RULES: SoundRule[] = [
  {
    id: 'rule-sokuon',
    script: 'hiragana',
    title: 'Sokuon (っ Kecil — Konsonan Ganda / Jeda)',
    japaneseLabel: '促音 (そくおん)',
    summary: 'Huruf っ kecil tidak dibaca "tsu", melainkan menciptakan jeda 1 ketukan penuh sebelum konsonan berikutnya.',
    explanation: [
      'Dalam bahasa Jepang, ritme ketukan (mora) sangat memengaruhi makna kata. Huruf っ kecil menahan napas/mulut selama 1 ketukan tepat pada posisi konsonan huruf sesudahnya.',
      'Dalam romaji, sokuon ditulis dengan menggandakan huruf konsonan berikutnya (misalnya kk, tt, ss, pp) — atau "tch" sebelum ち.',
    ],
    examples: [
      { japanese: 'きって vs きて', romaji: 'kitte vs kite', meaningId: 'prangko vs datanglah', noteId: 'きって (3 ketukan: ki-t-te) berbeda arti total dengan きて (2 ketukan).' },
      { japanese: 'ざっし', romaji: 'zasshi', meaningId: 'majalah', noteId: 'Tahan bunyi "s" selama satu ketukan sebelum "shi".' },
      { japanese: 'きっぷ', romaji: 'kippu', meaningId: 'tiket', noteId: 'Tutup bibir pada "p" selama 1 ketukan, lalu lepaskan "pu".' },
    ],
    commonPitfalls: ['Jangan membaca っ kecil sebagai "tsu" (salah: kitsute → benar: kit-te).'],
  },
  {
    id: 'rule-long-vowels',
    script: 'hiragana',
    title: 'Vokal Panjang (Chōon dalam Hiragana)',
    japaneseLabel: '長音 (ちょうおん)',
    summary: 'Memanjangkan bunyi vokal hingga 2 ketukan dapat mengubah arti kata sepenuhnya.',
    explanation: [
      'Vokal panjang pada Hiragana dibentuk dengan menambahkan huruf vokal di belakangnya: baris A + あ, baris I + い, baris U + う.',
      'Khusus baris E, biasanya diperpanjang dengan い (mis. せんせい → sensē), meski beberapa kata memakai え (mis. おねえさん).',
      'Khusus baris O, sebagian besar diperpanjang dengan う (mis. ありがとう → arigatō), sementara beberapa kata tradisional memakai お (mis. おおきい, とおい).',
    ],
    examples: [
      { japanese: 'おばさん vs おばあさん', romaji: 'obasan vs obāsan', meaningId: 'bibi / tante vs nenek', noteId: 'Tambahan あ mengubah arti dari bibi menjadi nenek!' },
      { japanese: 'おじさん vs おじいさん', romaji: 'ojisan vs ojīsan', meaningId: 'paman vs kakek', noteId: 'Tambahan い menggandakan panjang vokal i.' },
      { japanese: 'せんせい', romaji: 'sensei (sensē)', meaningId: 'guru / dosen', noteId: 'え + い dalam percakapan normal dilafalkan seperti "e" panjang.' },
      { japanese: 'ありがとう', romaji: 'arigatō', meaningId: 'terima kasih', noteId: 'と + う dilafalkan "tō" panjang, bukan "to-u" terpisah.' },
    ],
  },
  {
    id: 'rule-confusable-hiragana',
    script: 'hiragana',
    title: 'Perbedaan Bunyi & Bentuk yang Sering Membingungkan',
    japaneseLabel: 'まちがえやすい かな',
    summary: 'Fokus pada pasangan huruf yang mirip bentuk maupun bunyi bagi penutur bahasa Indonesia.',
    explanation: [
      'Bentuk mirip: わ (melengkung masuk) vs れ (menendang keluar) vs ね (bersimpul ekor); ぬ (bersimpul) vs め (tanpa simpul); は (1 palang) vs ほ (2 palang); る (punya bulatan) vs ろ (polos).',
      'Bunyi partikel khusus: は sebagai partikel dibaca "wa", へ sebagai partikel dibaca "e", dan を dibaca "o".',
      'Perbedaan ukuran huruf: びょういん (byōin = rumah sakit, ょ kecil) vs びよういん (biyōin = salon kecantikan, よ besar).',
    ],
    examples: [
      { japanese: 'びょういん vs びよういん', romaji: 'byōin vs biyōin', meaningId: 'rumah sakit vs salon', noteId: 'Perhatikan ukuran ょ kecil vs よ besar!' },
      { japanese: 'わたしは がっこうへ いきます', romaji: 'watashi wa gakkō e ikimasu', meaningId: 'Saya pergi ke sekolah', noteId: 'は dibaca "wa" dan へ dibaca "e" karena berperan sebagai partikel.' },
    ],
  },
];
