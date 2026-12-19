export type GameModeId = 'math' | 'indo' | 'mixed' | 'quick';

export type QuestionType = 'pg' | 'pgk';

export type Subject = 'Matematika' | 'Bahasa Indonesia';

export type DiagramId =
  | 'tepung'
  | 'bandingkan'
  | 'lampu'
  | 'paket'
  | 'bak'
  | 'taman'
  | 'bus'
  | 'segitiga'
  | 'nilai_rina'
  | 'perpustakaan'
  | 'akuarium_bonus';

export interface ReadingPassage {
  id: string;
  label: string;
  category: 'Teks Informasi' | 'Teks Fiksi';
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
}

export interface BaseQuestion {
  id: string;
  number: number;
  subject: Subject;
  element: string;
  type: QuestionType;
  prompt: string;
  explanation: string;
  explanationSteps: string[];
  hint: string;
  passageId?: string;
  diagram?: DiagramId;
  aquariumNote?: string;
  isBonus?: boolean;
}

export interface PgQuestion extends BaseQuestion {
  type: 'pg';
  options: string[];
  answerIndex: number;
}

export interface PgkQuestion extends BaseQuestion {
  type: 'pgk';
  labels: [string, string];
  rows: string[];
  answerIndices: number[]; // 0 or 1 per row
}

export type Question = PgQuestion | PgkQuestion;

export interface ModeConfig {
  id: GameModeId;
  title: string;
  shortTitle: string;
  subtitle: string;
  questionCountLabel: string;
  durationMinutes: number;
  lives: number;
  accentHex: string;
}

export const HERO_BG_IMAGE = '/src/assets/images/hero_tka_quest_bg_1797663938190.jpg';

export const QUESTION_TIME_LIMIT_SECONDS = 150; // 2 menit 30 detik per soal

export const MAX_HINTS_PER_SESSION = 3;

export const PASSAGES: Record<string, ReadingPassage> = {
  bank_sampah: {
    id: 'bank_sampah',
    label: 'Teks Informasi 1',
    category: 'Teks Informasi',
    title: 'Program Bank Sampah Cilik',
    image: '/src/assets/images/story_bank_sampah_1797663938529.jpg',
    imageAlt: 'Siswa SD memilah botol plastik bersih dan kardus bekas di dekat pot tanaman toga',
    paragraphs: [
      'Setiap Jumat pagi, SD Harapan Bangsa menjalankan program Bank Sampah Cilik di halaman sekolah. Seluruh siswa dari kelas satu hingga kelas enam diajak membawa sampah yang masih bisa dimanfaatkan kembali, seperti botol plastik bersih, kardus bekas, dan kertas layak pilah.',
      'Setelah ditimbang bersama petugas piket, berat botol plastik, kardus, dan kertas tersebut dicatat rapi di dalam buku tabungan kelas. Pencatatan ini membantu setiap kelas mengelola dana bersama secara teratur dan terencana.',
      'Hasil dana dari Bank Sampah Cilik tidak dibagikan secara tunai kepada siswa, melainkan dialokasikan untuk kebutuhan bersama, yaitu membeli bibit tanaman toga (tanaman obat keluarga), sapu lidi, dan perlengkapan kebersihan kelas. Dengan begitu, halaman sekolah tetap bersih sekaligus hijau.',
    ],
  },
  membaca_nyaring: {
    id: 'membaca_nyaring',
    label: 'Teks Informasi 2',
    category: 'Teks Informasi',
    title: 'Kebiasaan Membaca Nyaring',
    image: '/src/assets/images/story_membaca_nyaring_1797663939316.jpg',
    imageAlt: 'Dua siswa SD duduk di sudut baca kelas sambil membaca nyaring buku cerita',
    paragraphs: [
      'Sebelum pelajaran utama dimulai, banyak sekolah menerapkan kegiatan membaca nyaring selama 15 menit di sudut baca kelas. Kegiatan sederhana ini ternyata memberikan banyak manfaat bagi siswa sekolah dasar.',
      'Membaca nyaring secara rutin dapat melatih pelafalan kata yang jelas, intonasi yang tepat, konsentrasi saat menyimak, serta memperkaya kosakata baru. Siswa belajar memahami isi bacaan bukan hanya dengan mata, tetapi juga dengan pendengaran.',
      'Seusai membaca, guru biasanya meminta dua orang siswa maju untuk menceritakan kembali inti bacaan menggunakan kalimat mereka sendiri. Dengan cara ini, siswa terbiasa memahami gagasan utama tanpa perlu menyalin seluruh isi teks ke buku tulis.',
    ],
  },
  dompet_jujur: {
    id: 'dompet_jujur',
    label: 'Teks Fiksi 1',
    category: 'Teks Fiksi',
    title: 'Dompet di Dekat Parkiran',
    image: '/src/assets/images/story_dompet_jujur_1797663936842.jpg',
    imageAlt: 'Raka berdiri di dekat sepeda di halaman sekolah sambil memegang dompet kulit berwarna cokelat',
    paragraphs: [
      'Pagi itu, saat baru memarkir sepedanya di halaman sekolah, Raka melihat sebuah dompet kulit berwarna cokelat tergeletak di dekat batu jalan setapak. Raka segera memungutnya dan membuka sedikit untuk memastikan pemiliknya.',
      'Di dalam dompet itu terdapat kartu pelajar milik Edo, teman sekelasnya, serta uang tunai sebesar Rp25.000. Raka terdiam sejenak. Hatinya sempat ragu karena kemarin sore ban sepedanya bocor dan ia sedang membutuhkan biaya untuk menambal ban.',
      'Namun, Raka teringat betapa cemasnya perasaan Edo jika nanti menyadari dompet dan uang sakunya hilang. Ia menarik napas panjang, memantapkan hati, lalu bergegas mencari Edo di kelas untuk mengembalikan dompet tersebut beserta seluruh isinya.',
    ],
  },
  burung_gereja: {
    id: 'burung_gereja',
    label: 'Teks Fiksi 2',
    category: 'Teks Fiksi',
    title: 'Sayap Kecil di Taman Rumah',
    image: '/src/assets/images/story_burung_gereja_1797663939885.jpg',
    imageAlt: 'Nisa tersenyum membuka pintu sangkar kayu kecil saat anak burung gereja terbang ke langit cerah',
    paragraphs: [
      'Beberapa hari yang lalu, Nisa menemukan seekor anak burung gereja yang sayapnya terluka ringan di bawah pohon mangga. Dengan penuh kasih sayang, Nisa merawat anak burung itu di dalam sangkar kayu kecil, memberinya makan dan minum secara teratur setiap hari.',
      'Setelah satu minggu berlalu, bulu anak burung gereja itu tampak rapi kembali dan kepakan sayapnya sudah kuat. Pagi yang cerah itu, Nisa membawa sangkar kayu ke halaman taman yang dipenuhi bunga dan pepohonan hijau.',
      'Perlahan, Nisa membuka pintu sangkar. Anak burung gereja itu sempat melompat di ambang pintu sebelum akhirnya terbang bebas menuju langit biru. "Terbanglah kalau sudah siap," bisik Nisa sambil tersenyum.',
    ],
  },
};

export const AQUARIUM_CORRECTION_NOTE =
  'Catatan koreksi PDF: Pada soal pembuka bertopik akuarium di dokumen PDF, pernyataan ke-3 bernilai Benar sesuai pembahasan resmi.';

export const MATH_QUESTIONS: Question[] = [
  {
    id: 'math-1',
    number: 1,
    subject: 'Matematika',
    element: 'Bilangan',
    type: 'pg',
    diagram: 'tepung',
    prompt:
      'Sebuah toko kue memiliki 4 1/2 kg tepung terigu. Sebanyak 2/3 bagian dipakai untuk membuat roti, lalu sisanya dibagi sama rata ke dalam 3 wadah. Berapa berat tepung terigu pada tiap wadah?',
    options: ['1/2 kg', '3/4 kg', '1 1/2 kg', '3 kg'],
    answerIndex: 0,
    explanation: 'Terpakai 2/3 × 9/2 = 3 kg; sisa 1,5 kg; dibagi 3 wadah = 0,5 kg (1/2 kg).',
    explanationSteps: [
      'Ubah pecahan campuran: 4 1/2 kg = 9/2 kg (atau 4,5 kg).',
      'Tepung yang terpakai: 2/3 × 9/2 = 3 kg.',
      'Sisa tepung: 4,5 − 3 = 1,5 kg.',
      'Dibagi sama rata ke 3 wadah: 1,5 ÷ 3 = 0,5 kg = 1/2 kg.',
    ],
    hint: 'Ubah 4 1/2 kg menjadi 4,5 kg (atau 9/2). Cari dulu yang dipakai (2/3 bagian), lalu sisa tepungnya dibagi 3 wadah.',
  },
  {
    id: 'math-2',
    number: 2,
    subject: 'Matematika',
    element: 'Bilangan',
    type: 'pgk',
    diagram: 'bandingkan',
    prompt: 'Perhatikan bilangan 0,65; 5/8; dan 64%. Tentukan Benar atau Salah untuk setiap pernyataan berikut:',
    labels: ['Benar', 'Salah'],
    rows: [
      'Urutan dari terkecil ke terbesar adalah 5/8, 64%, 0,65.',
      'Selisih nilai terbesar dan terkecil adalah 0,025.',
      'Nilai 5/8 lebih besar daripada 64%.',
    ],
    answerIndices: [0, 0, 1],
    explanation: '5/8 = 0,625; 64% = 0,64; dan 0,65. Selisih 0,65 − 0,625 = 0,025.',
    explanationSteps: [
      'Ubah semua ke desimal: 5/8 = 0,625; 64% = 0,64; dan 0,65.',
      'Pernyataan 1 (Benar): urutan terkecil ke terbesar adalah 0,625 < 0,64 < 0,65.',
      'Pernyataan 2 (Benar): 0,65 − 0,625 = 0,025.',
      'Pernyataan 3 (Salah): 0,625 justru lebih kecil daripada 0,64.',
    ],
    hint: 'Ubah ketiga bilangan ke bentuk desimal dulu: 5/8 = 0,625 dan 64% = 0,64. Setelah sama-sama desimal, jadi mudah dibandingkan.',
  },
  {
    id: 'math-3',
    number: 3,
    subject: 'Matematika',
    element: 'Bilangan',
    type: 'pg',
    diagram: 'lampu',
    prompt:
      'Lampu A menyala setiap 6 menit, lampu B setiap 8 menit, dan lampu C setiap 12 menit. Ketiganya menyala bersamaan pukul 07.15. Pukul berapa ketiga lampu akan menyala bersamaan lagi?',
    options: ['07.27', '07.33', '07.39', '07.51'],
    answerIndex: 2,
    explanation: 'KPK(6, 8, 12) = 24 menit. 07.15 + 24 menit = 07.39.',
    explanationSteps: [
      'Faktorisasi prima: 6 = 2 × 3, 8 = 2³, 12 = 2² × 3.',
      'KPK = 2³ × 3 = 8 × 3 = 24 menit.',
      'Waktu menyala bersamaan berikutnya: 07.15 + 24 menit = 07.39.',
    ],
    hint: 'Soal menyala bersamaan kembali selalu menggunakan KPK. Cari KPK dari 6, 8, dan 12 lalu tambahkan ke 07.15.',
  },
  {
    id: 'math-4',
    number: 4,
    subject: 'Matematika',
    element: 'Bilangan',
    type: 'pg',
    diagram: 'paket',
    prompt:
      'Sebanyak 48 buku, 72 pulpen, dan 96 kotak susu akan dibagi merata ke dalam paket terbanyak yang mungkin dibuat. Berapa jumlah kotak susu dalam tiap paket?',
    options: ['4 kotak', '6 kotak', '8 kotak', '12 kotak'],
    answerIndex: 0,
    explanation: 'FPB(48, 72, 96) = 24 paket. Jumlah kotak susu tiap paket = 96 ÷ 24 = 4 kotak.',
    explanationSteps: [
      'Faktorisasi prima: 48 = 2⁴ × 3, 72 = 2³ × 3², 96 = 2⁵ × 3.',
      'FPB = 2³ × 3 = 8 × 3 = 24 paket terbanyak.',
      'Jumlah kotak susu per paket: 96 ÷ 24 = 4 kotak.',
    ],
    hint: 'Untuk membagi barang ke paket terbanyak yang sama rata, cari FPB(48, 72, 96). Setelah itu bagi 96 dengan FPB tersebut.',
  },
  {
    id: 'math-5',
    number: 5,
    subject: 'Matematika',
    element: 'Geometri & Pengukuran',
    type: 'pg',
    diagram: 'bak',
    prompt:
      'Sebuah bak air berbentuk balok berukuran 90 cm × 50 cm × 60 cm telah terisi 3/5 bagian. Berapa liter air lagi yang diperlukan hingga bak terisi penuh?',
    options: ['108 liter', '162 liter', '270 liter', '432 liter'],
    answerIndex: 0,
    explanation: 'Volume total 270 liter; sisa bagian kosong = 2/5 × 270 = 108 liter.',
    explanationSteps: [
      'Volume bak penuh = 90 × 50 × 60 = 270.000 cm³ = 270 liter.',
      'Bagian yang belum terisi = 1 − 3/5 = 2/5 bagian.',
      'Air yang dibutuhkan = 2/5 × 270 = 108 liter.',
    ],
    hint: 'Ingat: 1 liter = 1.000 cm³. Hitung volume penuh dalam liter, lalu kalikan dengan bagian yang masih kosong (2/5).',
    aquariumNote: AQUARIUM_CORRECTION_NOTE,
  },
  {
    id: 'math-6',
    number: 6,
    subject: 'Matematika',
    element: 'Geometri & Pengukuran',
    type: 'pg',
    diagram: 'taman',
    prompt:
      'Sebuah taman berbentuk persegi panjang berukuran 24 m × 16 m memiliki kolam berbentuk persegi dengan sisi 6 m di bagian tengah. Berapa luas taman di luar kolam?',
    options: ['348 m²', '384 m²', '420 m²', '456 m²'],
    answerIndex: 0,
    explanation: 'Luas taman 384 m² dikurangi luas kolam 36 m² = 348 m².',
    explanationSteps: [
      'Luas taman = 24 m × 16 m = 384 m².',
      'Luas kolam = 6 m × 6 m = 36 m².',
      'Luas taman di luar kolam = 384 − 36 = 348 m².',
    ],
    hint: 'Hitung luas seluruh taman persegi panjang (p × l), lalu kurangi dengan luas kolam persegi (s × s).',
  },
  {
    id: 'math-7',
    number: 7,
    subject: 'Matematika',
    element: 'Geometri & Pengukuran',
    type: 'pgk',
    diagram: 'bus',
    prompt:
      'Sebuah bus menempuh jarak 180 km dari Kota X ke Kota Y. Bus berangkat pukul 06.00 dengan kecepatan rata-rata 60 km/jam dan istirahat 30 menit di perjalanan. Tentukan Benar atau Salah:',
    labels: ['Benar', 'Salah'],
    rows: [
      'Waktu tempuh aktif (tanpa istirahat) adalah 3 jam.',
      'Bus tiba di Kota Y pada pukul 09.00.',
      'Jika kecepatan menjadi 90 km/jam (tetap istirahat 30 menit), bus tiba pukul 08.30.',
    ],
    answerIndices: [0, 1, 0],
    explanation: 'Aktif 3 jam + istirahat 30 mnt = tiba 09.30. Pada 90 km/jam: 2 jam + 30 mnt = 08.30.',
    explanationSteps: [
      'Pernyataan 1 (Benar): waktu aktif = 180 ÷ 60 = 3 jam.',
      'Pernyataan 2 (Salah): 06.00 + 3 jam + 30 menit = 09.30 (bukan 09.00).',
      'Pernyataan 3 (Benar): 180 ÷ 90 = 2 jam; 06.00 + 2 jam 30 menit = 08.30.',
    ],
    hint: 'Rumus waktu = jarak ÷ kecepatan. Jangan lupa tambahkan waktu istirahat 30 menit saat menghitung jam tiba!',
  },
  {
    id: 'math-8',
    number: 8,
    subject: 'Matematika',
    element: 'Geometri & Pengukuran',
    type: 'pg',
    diagram: 'segitiga',
    prompt: 'Sebuah segitiga memiliki dua sudut berukuran 48° dan 57°. Berdasarkan besar sudutnya, segitiga tersebut adalah jenis segitiga...',
    options: ['Siku-siku', 'Tumpul', 'Lancip', 'Sama sisi'],
    answerIndex: 2,
    explanation: 'Sudut ketiga adalah 75°. Karena ketiga sudutnya kurang dari 90°, jenisnya segitiga lancip.',
    explanationSteps: [
      'Jumlah ketiga sudut segitiga selalu 180°.',
      'Sudut ketiga = 180° − (48° + 57°) = 180° − 105° = 75°.',
      'Semua sudut (48°, 57°, 75°) kurang dari 90°, maka segitiga lancip.',
    ],
    hint: 'Jumlah ketiga sudut dalam segitiga selalu 180°. Cari dulu besar sudut ketiga, lalu bandingkan ketiganya dengan 90°.',
  },
  {
    id: 'math-9',
    number: 9,
    subject: 'Matematika',
    element: 'Data',
    type: 'pg',
    diagram: 'nilai_rina',
    prompt: 'Nilai ulangan Rina adalah 78, 84, 90, 76, dan x. Jika rata-rata kelima nilai tersebut adalah 83, berapakah nilai x?',
    options: ['85', '87', '88', '91'],
    answerIndex: 1,
    explanation: 'Total 5 × 83 = 415; jumlah 4 nilai pertama = 328; maka x = 415 − 328 = 87.',
    explanationSteps: [
      'Jumlah total 5 nilai = 5 × 83 = 415.',
      'Jumlah 4 nilai diketahui = 78 + 84 + 90 + 76 = 328.',
      'Nilai x = 415 − 328 = 87.',
    ],
    hint: 'Kalikan jumlah seluruh ulangan (5) dengan rata-rata (83) untuk dapat total nilai target, lalu kurangi dengan 4 nilai yang ada.',
  },
  {
    id: 'math-10',
    number: 10,
    subject: 'Matematika',
    element: 'Data',
    type: 'pgk',
    diagram: 'perpustakaan',
    prompt:
      'Data pengunjung perpustakaan selama 4 hari: Senin (28 orang), Selasa (34 orang), Rabu (22 orang), Kamis (36 orang). Tentukan Benar atau Salah:',
    labels: ['Benar', 'Salah'],
    rows: [
      'Total pengunjung selama 4 hari adalah 120 orang.',
      'Rata-rata pengunjung per hari adalah 32 orang.',
      'Selisih pengunjung terbanyak dan tersedikit adalah 14 orang.',
    ],
    answerIndices: [0, 1, 0],
    explanation: 'Total 120 orang, rata-rata 30 orang per hari, dan selisih 36 − 22 = 14 orang.',
    explanationSteps: [
      'Pernyataan 1 (Benar): 28 + 34 + 22 + 36 = 120 orang.',
      'Pernyataan 2 (Salah): rata-rata = 120 ÷ 4 = 30 orang (bukan 32).',
      'Pernyataan 3 (Benar): selisih tertinggi dan terendah = 36 − 22 = 14 orang.',
    ],
    hint: 'Jumlahkan keempat angka pengunjung untuk total. Rata-rata = total ÷ 4 hari. Selisih = nilai tertinggi − terendah.',
  },
];

export const BONUS_AQUARIUM_QUESTION: PgkQuestion = {
  id: 'math-bonus-akuarium',
  number: 11,
  subject: 'Matematika',
  element: 'Bonus Akuarium',
  type: 'pgk',
  isBonus: true,
  diagram: 'akuarium_bonus',
  prompt:
    'Sebuah akuarium berbentuk balok berukuran panjang 80 cm, lebar 40 cm, dan tinggi 50 cm diisi air hingga ketinggian 40 cm. Tentukan Benar atau Salah untuk setiap pernyataan berikut:',
  labels: ['Benar', 'Salah'],
  rows: [
    'Volume penuh akuarium tersebut adalah 160 liter.',
    'Tinggi air saat ini mencapai 1/2 bagian dari tinggi akuarium.',
    'Diperlukan tambahan 32 liter air agar akuarium terisi penuh.',
  ],
  answerIndices: [0, 1, 0],
  explanation: 'Volume penuh = 160 liter, air terisi 4/5 bagian (128 liter), sehingga butuh tambahan 32 liter (pernyataan ke-3 Benar).',
  explanationSteps: [
    'Pernyataan 1 (Benar): Volume penuh = 80 × 40 × 50 = 160.000 cm³ = 160 liter.',
    'Pernyataan 2 (Salah): Tinggi air 40/50 = 4/5 bagian akuarium (bukan 1/2 bagian).',
    'Pernyataan 3 (Benar): Volume air saat ini = 80 × 40 × 40 = 128 liter; sisa kosong = 160 − 128 = 32 liter.',
  ],
  hint: 'Hitung volume penuh (p×l×t) lalu bagi 1.000 agar jadi liter. Bandingkan tinggi air (40 cm) dengan tinggi akuarium (50 cm).',
  aquariumNote:
    'Catatan koreksi PDF: Soal ini menampilkan versi latihan akuarium dengan kunci pernyataan ke-3 bernilai Benar sesuai pembahasan PDF.',
};

export const INDO_QUESTIONS: Question[] = [
  {
    id: 'indo-1',
    number: 1,
    subject: 'Bahasa Indonesia',
    element: 'Teks Informasi 1',
    type: 'pg',
    passageId: 'bank_sampah',
    prompt: 'Berdasarkan bacaan tersebut, ke mana hasil dana Bank Sampah Cilik dialokasikan?',
    options: [
      'Dibagikan tunai setiap hari Jumat',
      'Untuk biaya wisata akhir tahun siswa',
      'Membeli bibit tanaman toga & perlengkapan kebersihan',
      'Diserahkan langsung ke tempat pembuangan akhir',
    ],
    answerIndex: 2,
    explanation: 'Tertulis jelas bahwa dana dipakai membeli bibit tanaman toga, sapu lidi, dan perlengkapan kebersihan kelas.',
    explanationSteps: [
      'Periksa paragraf ketiga teks "Program Bank Sampah Cilik".',
      'Dana tidak dibagikan tunai, tetapi dibelikan bibit tanaman toga, sapu lidi, dan perlengkapan kebersihan kelas.',
    ],
    hint: 'Baca paragraf terakhir (paragraf ke-3) untuk melihat untuk apa hasil dana Bank Sampah Cilik dibelanjakan.',
  },
  {
    id: 'indo-2',
    number: 2,
    subject: 'Bahasa Indonesia',
    element: 'Teks Informasi 1',
    type: 'pg',
    passageId: 'bank_sampah',
    prompt: 'Alasan utama dilakukannya pencatatan berat sampah di buku tabungan kelas adalah...',
    options: [
      'Menghindari kegiatan menimbang sampah',
      'Mengelola dana bersama secara teratur',
      'Mengganti kewajiban membawa botol bersih',
      'Membatasi jumlah peserta program',
    ],
    answerIndex: 1,
    explanation: 'Pencatatan membantu setiap kelas mengelola dana bersama secara teratur dan terencana.',
    explanationSteps: [
      'Lihat paragraf kedua: berat sampah dicatat rapi di buku tabungan kelas.',
      'Tujuannya untuk memudahkan pengelolaan dana bersama secara teratur dan terencana.',
    ],
    hint: 'Fokus pada kalimat kedua di paragraf 2 yang menjelaskan manfaat mencatat berat sampah di buku tabungan kelas.',
  },
  {
    id: 'indo-3',
    number: 3,
    subject: 'Bahasa Indonesia',
    element: 'Teks Informasi 1',
    type: 'pgk',
    passageId: 'bank_sampah',
    prompt: 'Tentukan Sesuai atau Tidak Sesuai berdasarkan informasi pada teks Bank Sampah Cilik:',
    labels: ['Sesuai', 'Tidak Sesuai'],
    rows: [
      'Mencakup bahan anorganik dan kertas layak pilah.',
      'Hanya berlangsung pada hari libur sekolah.',
      'Mendukung kebersihan sekaligus penghijauan sekolah.',
    ],
    answerIndices: [0, 1, 0],
    explanation: 'Kegiatan dilakukan setiap Jumat pagi (bukan hari libur) untuk kebersihan dan penghijauan tanaman toga.',
    explanationSteps: [
      'Pernyataan 1 (Sesuai): mencakup botol plastik bersih, kardus bekas, dan kertas layak pilah.',
      'Pernyataan 2 (Tidak Sesuai): berlangsung setiap Jumat pagi saat sekolah aktif, bukan hari libur.',
      'Pernyataan 3 (Sesuai): dananya dipakai untuk sapu lidi, kebersihan kelas, serta bibit toga.',
    ],
    hint: 'Cek ulang jadwal pelaksanaannya di kalimat pertama dan jenis sampah yang dikumpulkan di paragraf pertama.',
  },
  {
    id: 'indo-4',
    number: 4,
    subject: 'Bahasa Indonesia',
    element: 'Teks Informasi 2',
    type: 'pg',
    passageId: 'membaca_nyaring',
    prompt: 'Ide pokok dari bacaan "Kebiasaan Membaca Nyaring" adalah...',
    options: [
      'Cara memilih buku terbaik untuk lomba sekolah',
      'Manfaat dan pelaksanaan membaca nyaring sebelum belajar',
      'Kendala siswa saat menghafalkan teks panjang',
      'Aturan mengerjakan ulangan harian di kelas',
    ],
    answerIndex: 1,
    explanation: 'Teks membahas pelaksanaan singkat (15 menit) dan manfaat membaca nyaring sebelum pelajaran dimulai.',
    explanationSteps: [
      'Paragraf 1 mengenalkan kegiatan 15 menit sebelum pelajaran dimulai.',
      'Paragraf 2–3 menjelaskan manfaat dan cara melakukannya bersama siswa.',
    ],
    hint: 'Ide pokok adalah inti yang dibahas hampir di semua paragraf: perhatikan topik utama yang selalu diulang.',
  },
  {
    id: 'indo-5',
    number: 5,
    subject: 'Bahasa Indonesia',
    element: 'Teks Informasi 2',
    type: 'pgk',
    passageId: 'membaca_nyaring',
    prompt: 'Tentukan Benar atau Salah berdasarkan isi bacaan tentang membaca nyaring:',
    labels: ['Benar', 'Salah'],
    rows: [
      'Durasi kegiatan membaca nyaring sekitar 15 menit.',
      'Siswa diminta menyalin seluruh isi teks ke buku tulis.',
    ],
    answerIndices: [0, 1],
    explanation: 'Siswa menceritakan kembali inti bacaan dengan kalimat sendiri, bukan menyalin seluruh teks.',
    explanationSteps: [
      'Pernyataan 1 (Benar): tertulis dilakukan selama 15 menit sebelum pelajaran.',
      'Pernyataan 2 (Salah): dua siswa menceritakan kembali inti bacaan tanpa menyalin seluruh teks.',
    ],
    hint: 'Periksa kalimat terakhir di paragraf ke-3 tentang apa yang dilakukan dua siswa selesai membaca.',
  },
  {
    id: 'indo-6',
    number: 6,
    subject: 'Bahasa Indonesia',
    element: 'Teks Fiksi 1',
    type: 'pg',
    passageId: 'dompet_jujur',
    prompt: 'Sikap Raka yang akhirnya mengembalikan dompet kepada Edo menunjukkan sifat...',
    options: ['Ceroboh', 'Jujur dan berempati', 'Pendendam', 'Pemalu'],
    answerIndex: 1,
    explanation: 'Raka memilih jujur mengembalikan dompet karena membayangkan kecemasan Edo.',
    explanationSteps: [
      'Raka memikirkan perasaan Edo jika kehilangan dompet dan uang sakunya (empati).',
      'Ia tetap mengembalikan dompet beserta seluruh isinya (jujur).',
    ],
    hint: 'Perhatikan keputusan akhir Raka di paragraf 3: ia mengingat perasaan Edo lalu mengembalikan seluruh isi dompet.',
  },
  {
    id: 'indo-7',
    number: 7,
    subject: 'Bahasa Indonesia',
    element: 'Teks Fiksi 1',
    type: 'pg',
    passageId: 'dompet_jujur',
    prompt: 'Apa yang sempat membuat Raka merasa ragu sebelum mengembalikan dompet tersebut?',
    options: [
      'Ia tidak mengetahui alamat rumah Edo',
      'Ia sedang membutuhkan uang untuk tambal ban sepeda',
      'Uang di dalam dompet sudah hilang',
      'Ia terburu-buru mengerjakan tugas kelompok',
    ],
    answerIndex: 1,
    explanation: 'Raka sempat ragu karena kemarin sore ban sepedanya bocor dan membutuhkan biaya tambal ban.',
    explanationSteps: [
      'Periksa paragraf kedua: "ban sepedanya bocor dan ia sedang membutuhkan biaya untuk menambal ban."',
    ],
    hint: 'Baca kembali kalimat terakhir paragraf ke-2 tentang kejadian yang dialami sepeda Raka kemarin sore.',
  },
  {
    id: 'indo-8',
    number: 8,
    subject: 'Bahasa Indonesia',
    element: 'Teks Fiksi 1',
    type: 'pgk',
    passageId: 'dompet_jujur',
    prompt: 'Tentukan Sesuai atau Tidak Sesuai berdasarkan cerita "Dompet di Dekat Parkiran":',
    labels: ['Sesuai', 'Tidak Sesuai'],
    rows: [
      'Empati membantu Raka mengatasi dorongan kepentingan pribadi.',
      'Dompet yang ditemukan tidak memuat identitas pemiliknya.',
    ],
    answerIndices: [0, 1],
    explanation: 'Di dalam dompet jelas terdapat kartu pelajar milik Edo sebagai identitas pemilik.',
    explanationSteps: [
      'Pernyataan 1 (Sesuai): rasa cemas yang dibayangkan Raka untuk Edo membuatnya mengalahkan keraguan pribadi.',
      'Pernyataan 2 (Tidak Sesuai): di dalam dompet terdapat kartu pelajar milik Edo.',
    ],
    hint: 'Periksa paragraf 2 untuk melihat apakah ada benda identitas pemilik di dalam dompet tersebut.',
  },
  {
    id: 'indo-9',
    number: 9,
    subject: 'Bahasa Indonesia',
    element: 'Teks Fiksi 2',
    type: 'pg',
    passageId: 'burung_gereja',
    prompt: 'Amanat (pesan moral) yang dapat dipetik dari cerita "Sayap Kecil di Taman Rumah" adalah...',
    options: [
      'Sebaiknya semua hewan liar dipelihara di dalam sangkar',
      'Berilah kebebasan saat makhluk hidup sudah pulih kembali',
      'Anak burung cukup diberi makan seminggu sekali saja',
      'Pagar kayu lebih aman daripada pepohonan di taman',
    ],
    answerIndex: 1,
    explanation: 'Nisa merawat anak burung yang terluka hingga pulih, lalu melepaskannya kembali ke alam bebas.',
    explanationSteps: [
      'Kasih sayang sejati terhadap satwa liar ditunjukkan dengan menolong saat terluka lalu mengembalikannya ke habitatnya.',
    ],
    hint: 'Pikirkan pelajaran baik apa yang dicontohkan Nisa saat anak burung gereja itu akhirnya sembuh dan kuat terbang.',
  },
  {
    id: 'indo-10',
    number: 10,
    subject: 'Bahasa Indonesia',
    element: 'Teks Fiksi 2',
    type: 'pgk',
    passageId: 'burung_gereja',
    prompt: 'Tentukan Benar atau Salah mengenai sikap tokoh Nisa dalam cerita tersebut:',
    labels: ['Benar', 'Salah'],
    rows: [
      'Senyum Nisa menandakan ia ikhlas melepas anak burung gereja.',
      'Nisa marah karena anak burung tidak mau kembali ke sangkar.',
    ],
    answerIndices: [0, 1],
    explanation: 'Nisa berbisik lembut dan tersenyum ikhlas saat melihat burung gereja itu terbang bebas.',
    explanationSteps: [
      'Pernyataan 1 (Benar): kalimat "Terbanglah kalau sudah siap, bisik Nisa sambil tersenyum" menunjukkan keikhlasan.',
      'Pernyataan 2 (Salah): tidak ada kemarahan; Nisa justru senang burung itu pulih dan bebas.',
    ],
    hint: 'Perhatikan ekspresi wajah dan ucapan terakhir Nisa ketika membuka pintu sangkar di paragraf ketiga.',
  },
];

export const MODE_CONFIGS: Record<GameModeId, ModeConfig> = {
  math: {
    id: 'math',
    title: 'Paket Matematika',
    shortTitle: 'Matematika',
    subtitle: 'Bilangan, Geometri & Pengukuran, dan Data',
    questionCountLabel: '10 soal',
    durationMinutes: 25,
    lives: 4,
    accentHex: '#1D4ED8',
  },
  indo: {
    id: 'indo',
    title: 'Paket Bahasa Indonesia',
    shortTitle: 'Bahasa Indonesia',
    subtitle: 'Teks Informasi & Teks Fiksi dengan panel bacaan',
    questionCountLabel: '10 soal',
    durationMinutes: 20,
    lives: 4,
    accentHex: '#059669',
  },
  mixed: {
    id: 'mixed',
    title: 'Mode Campuran',
    shortTitle: 'Campuran',
    subtitle: 'Seluruh paket Matematika & Bahasa Indonesia',
    questionCountLabel: '20 soal',
    durationMinutes: 45,
    lives: 5,
    accentHex: '#D97706',
  },
  quick: {
    id: 'quick',
    title: 'Latihan Cepat',
    shortTitle: 'Latihan Cepat',
    subtitle: 'Sesi ringkas acak berisi campuran PG & PGK',
    questionCountLabel: '5 soal',
    durationMinutes: 8,
    lives: 3,
    accentHex: '#7C3AED',
  },
};

export const ELEMENT_DISPLAY_ORDER = [
  'Bilangan',
  'Geometri & Pengukuran',
  'Data',
  'Bonus Akuarium',
  'Teks Informasi 1',
  'Teks Informasi 2',
  'Teks Fiksi 1',
  'Teks Fiksi 2',
];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildQuestionList(mode: GameModeId, includeAquariumBonus: boolean): Question[] {
  if (mode === 'math') {
    return includeAquariumBonus ? [...MATH_QUESTIONS, BONUS_AQUARIUM_QUESTION] : [...MATH_QUESTIONS];
  }
  if (mode === 'indo') {
    return [...INDO_QUESTIONS];
  }
  if (mode === 'mixed') {
    const base = [...MATH_QUESTIONS, ...INDO_QUESTIONS];
    return includeAquariumBonus ? [...base, BONUS_AQUARIUM_QUESTION] : base;
  }
  // Quick mode: 3 Math (ensure 1 PGK + 2 PG) and 2 Indo (ensure 1 PGK + 1 PG)
  const mathPg = shuffle(MATH_QUESTIONS.filter((q) => q.type === 'pg'));
  const mathPgk = shuffle(
    includeAquariumBonus
      ? [...MATH_QUESTIONS.filter((q) => q.type === 'pgk'), BONUS_AQUARIUM_QUESTION]
      : MATH_QUESTIONS.filter((q) => q.type === 'pgk')
  );
  const indoPg = shuffle(INDO_QUESTIONS.filter((q) => q.type === 'pg'));
  const indoPgk = shuffle(INDO_QUESTIONS.filter((q) => q.type === 'pgk'));

  const pick = [mathPg[0], mathPgk[0], indoPg[0], mathPg[1], indoPgk[0]];
  return pick;
}

export function getModeDurationSeconds(mode: GameModeId, questionCount: number): number {
  void mode;
  return questionCount * QUESTION_TIME_LIMIT_SECONDS;
}
