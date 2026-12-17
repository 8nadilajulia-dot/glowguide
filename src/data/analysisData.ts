import type {
  BeautyArticle,
  FaceShape,
  MakeupCategory,
  SkinConcern,
  SkinTone,
  SkinType,
  Undertone,
} from '../types';

export interface QuestionOption {
  id: string;
  label: string;
  description?: string;
  scores: Record<string, number>;
}

export interface QuizQuestion {
  id: string;
  question: string;
  subtitle: string;
  options: QuestionOption[];
}

// ==================== 1. KUESIONER JENIS KULIT ====================
export const SKIN_TYPE_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: '1. Bagaimana kondisi kulit setelah mencuci wajah?',
    subtitle: 'Amati sensasi kulit sekitar 15–30 menit setelah dibilas tanpa skincare.',
    options: [
      {
        id: 'q1-oily',
        label: 'Terasa segar sebentar, lalu cepat berminyak kembali',
        scores: { 'Kulit Berminyak': 3, 'Kulit Kombinasi': 1 },
      },
      {
        id: 'q1-dry',
        label: 'Terasa kencang, kering, atau sedikit tertarik',
        scores: { 'Kulit Kering': 3, 'Kulit Sensitif': 1 },
      },
      {
        id: 'q1-combo',
        label: 'Area T-zone terasa licin, sedangkan pipi terasa biasa atau agak kering',
        scores: { 'Kulit Kombinasi': 3 },
      },
      {
        id: 'q1-normal',
        label: 'Terasa bersih, lembut, dan nyaman tanpa rasa tertarik atau licin',
        scores: { 'Kulit Normal': 3 },
      },
      {
        id: 'q1-sensitive',
        label: 'Terasa agak perih, hangat, atau tampak sedikit memerah',
        scores: { 'Kulit Sensitif': 3 },
      },
    ],
  },
  {
    id: 'q2',
    question: '2. Apakah wajah mudah terlihat berminyak?',
    subtitle: 'Perhatikan kilap pada wajah di siang hari.',
    options: [
      {
        id: 'q2-yes-all',
        label: 'Ya, hampir seluruh wajah tampak mengilap setelah beberapa jam',
        scores: { 'Kulit Berminyak': 3 },
      },
      {
        id: 'q2-tzone',
        label: 'Hanya di area tertentu seperti dahi dan hidung saja',
        scores: { 'Kulit Kombinasi': 3 },
      },
      {
        id: 'q2-no-matte',
        label: 'Hampir tidak pernah, wajah cenderung terlihat kering atau matte',
        scores: { 'Kulit Kering': 3 },
      },
      {
        id: 'q2-balanced',
        label: 'Sedikit saja di siang hari, masih terasa seimbang',
        scores: { 'Kulit Normal': 3 },
      },
    ],
  },
  {
    id: 'q3',
    question: '3. Apakah kulit sering terasa kering atau tertarik?',
    subtitle: 'Termasuk saat berada di ruangan ber-AC atau setelah beraktivitas.',
    options: [
      {
        id: 'q3-often',
        label: 'Sering sekali, kadang disertai kulit mengelupas halus',
        scores: { 'Kulit Kering': 3, 'Kulit Sensitif': 1 },
      },
      {
        id: 'q3-cheeks',
        label: 'Kadang-kadang, terutama di area pipi saja',
        scores: { 'Kulit Kombinasi': 2, 'Kulit Kering': 1 },
      },
      {
        id: 'q3-rare',
        label: 'Jarang, hanya jika cuaca sangat dingin atau berangin',
        scores: { 'Kulit Normal': 3 },
      },
      {
        id: 'q3-never',
        label: 'Hampir tidak pernah terasa kering',
        scores: { 'Kulit Berminyak': 2, 'Kulit Normal': 1 },
      },
    ],
  },
  {
    id: 'q4',
    question: '4. Apakah bagian dahi, hidung, dan dagu lebih berminyak daripada pipi?',
    subtitle: 'Area ini dikenal sebagai T-zone pada wajah.',
    options: [
      {
        id: 'q4-yes-clear',
        label: 'Ya, perbedaannya cukup jelas antara T-zone dan pipi',
        scores: { 'Kulit Kombinasi': 3 },
      },
      {
        id: 'q4-all-oily',
        label: 'Semuanya sama-sama berminyak, termasuk area pipi',
        scores: { 'Kulit Berminyak': 3 },
      },
      {
        id: 'q4-even',
        label: 'Tidak, kondisi T-zone dan pipi terasa merata dan seimbang',
        scores: { 'Kulit Normal': 3 },
      },
      {
        id: 'q4-dry',
        label: 'Tidak, baik T-zone maupun pipi sama-sama cenderung kering',
        scores: { 'Kulit Kering': 3 },
      },
    ],
  },
  {
    id: 'q5',
    question: '5. Apakah kulit mudah mengalami kemerahan atau iritasi?',
    subtitle: 'Misalnya saat mencoba produk baru atau terkena paparan sinar matahari.',
    options: [
      {
        id: 'q5-very',
        label: 'Ya, kulit sangat mudah memerah, gatal, atau terasa perih',
        scores: { 'Kulit Sensitif': 4 },
      },
      {
        id: 'q5-sometimes',
        label: 'Kadang-kadang jika memakai produk dengan parfum atau bahan aktif kuat',
        scores: { 'Kulit Sensitif': 2, 'Kulit Kering': 1 },
      },
      {
        id: 'q5-rare',
        label: 'Jarang mengalami kemerahan kecuali sangat terpapar matahari',
        scores: { 'Kulit Normal': 2, 'Kulit Kombinasi': 1 },
      },
      {
        id: 'q5-no',
        label: 'Tidak mudah iritasi, kulit cenderung tahan terhadap berbagai produk',
        scores: { 'Kulit Berminyak': 1, 'Kulit Normal': 2 },
      },
    ],
  },
];

export interface SkinTypeDetail {
  type: SkinType;
  tagline: string;
  characteristics: string[];
  careNeeds: string[];
  morningRoutine: string[];
  nightRoutine: string[];
}

export const SKIN_TYPE_DETAILS: Record<SkinType, SkinTypeDetail> = {
  'Kulit Berminyak': {
    type: 'Kulit Berminyak',
    tagline: 'Produksi sebum aktif dengan kilap alami yang mudah muncul.',
    characteristics: [
      'Pori-pori cenderung terlihat lebih jelas, terutama di area hidung dan pipi bagian dalam.',
      'Wajah mudah tampak mengilap beberapa jam setelah dibersihkan.',
      'Lebih rentan terhadap komedo dan jerawat bila pori-pori tersumbat.',
    ],
    careNeeds: [
      'Pembersih wajah lembut yang mampu mengangkat sebum tanpa membuat kulit kering.',
      'Pelembap bertekstur gel ringan (oil-free / water-based) agar hidrasi tetap terjaga.',
      'Tabir surya bertekstur gel atau fluid yang tidak terasa berat.',
    ],
    morningRoutine: [
      'Pembersih wajah berbusa lembut (gentle foaming cleanser)',
      'Toner penyeimbang atau menghidrasi ringan',
      'Serum Niacinamide untuk membantu mengontrol tampilan minyak',
      'Pelembap gel ringan',
      'Tabir surya gel minimal SPF 30 PA+++',
    ],
    nightRoutine: [
      'Pembersihan ganda (micellar water / cleansing oil + facial wash)',
      'Toner penenang atau eksfoliasi ringan (2–3x seminggu)',
      'Serum BHA / Centella untuk merawat pori-pori',
      'Pelembap water-gel untuk mengunci hidrasi semalaman',
    ],
  },
  'Kulit Kering': {
    type: 'Kulit Kering',
    tagline: 'Membutuhkan ekstra kelembapan agar tetap lembut dan kenyal.',
    characteristics: [
      'Kulit sering terasa kencang atau tertarik setelah mencuci wajah.',
      'Tekstur terkadang terasa kasar atau tampak sedikit mengelupas halus.',
      'Garis halus lebih mudah terlihat ketika kulit kurang terhidrasi.',
    ],
    careNeeds: [
      'Pembersih wajah berformula lembut tanpa busa berlebih dan bebas alkohol keras.',
      'Kandungan humektan dan emolien seperti Hyaluronic Acid, Ceramide, dan Squalane.',
      'Pelembap krim atau gel-krim yang kaya nutrisi untuk mengunci kadar air.',
    ],
    morningRoutine: [
      'Pembersih wajah lembut (milk / hydrating gel cleanser)',
      'Hydrating toner berlapis tipis untuk menambah kelembapan',
      'Serum Hyaluronic Acid atau Peptide',
      'Pelembap krim dengan kandungan Ceramide',
      'Tabir surya bertekstur essence atau krim yang melembapkan',
    ],
    nightRoutine: [
      'Pembersih wajah lembut yang tidak mengikis minyak alami kulit',
      'Hydrating toner yang menenangkan',
      'Serum pelembap intensif',
      'Pelembap krim yang lebih kaya untuk menjaga skin barrier saat tidur',
    ],
  },
  'Kulit Kombinasi': {
    type: 'Kulit Kombinasi',
    tagline: 'Memadukan area T-zone yang berminyak dan pipi yang normal atau kering.',
    characteristics: [
      'Dahi, hidung, dan dagu (T-zone) lebih cepat mengilap di siang hari.',
      'Area pipi dan sekitar rahang terasa normal hingga cenderung kering.',
      'Memerlukan pendekatan perawatan yang seimbang di setiap zona wajah.',
    ],
    careNeeds: [
      'Pembersih wajah pH seimbang yang membersihkan tanpa membuat pipi kering.',
      'Pelembap ringan yang dapat ditambah sedikit lebih banyak di area pipi.',
      'Kandungan penyeimbang seperti Niacinamide dan Hyaluronic Acid.',
    ],
    morningRoutine: [
      'Pembersih wajah pH seimbang',
      'Toner menghidrasi yang ringan',
      'Serum Niacinamide 5% untuk menyeimbangkan T-zone',
      'Pelembap gel-krim ringan',
      'Tabir surya ringan tanpa rasa lengket',
    ],
    nightRoutine: [
      'Pembersih lembut setelah beraktivitas',
      'Toner penenang dan penghidrasi',
      'Serum sesuai kebutuhan (misal BHA tipis di T-zone bila ada komedo)',
      'Pelembap merata, dengan lapisan ekstra tipis di area pipi yang kering',
    ],
  },
  'Kulit Normal': {
    type: 'Kulit Normal',
    tagline: 'Keseimbangan alami antara kadar air dan minyak kulit.',
    characteristics: [
      'Tekstur kulit terasa halus, kenyal, dan jarang bermasalah.',
      'Pori-pori tampak kecil dan tidak mudah tersumbat.',
      'Tidak terlalu berminyak maupun terlalu kering sepanjang hari.',
    ],
    careNeeds: [
      'Perawatan dasar yang konsisten untuk mempertahankan kesehatan kulit.',
      'Antioksidan ringan seperti Vitamin C atau Niacinamide untuk menjaga kecerahan.',
      'Perlindungan tabir surya setiap hari agar kulit tetap terawat.',
    ],
    morningRoutine: [
      'Pembersih wajah lembut',
      'Toner penyegar',
      'Serum antioksidan (Vitamin C / Niacinamide)',
      'Pelembap ringan',
      'Tabir surya minimal SPF 30',
    ],
    nightRoutine: [
      'Pembersih wajah untuk mengangkat sisa tabir surya dan debu',
      'Toner penghidrasi',
      'Serum pencerah atau hidrasi',
      'Pelembap malam yang nyaman',
    ],
  },
  'Kulit Sensitif': {
    type: 'Kulit Sensitif',
    tagline: 'Memerlukan formula lembut, minimal iritan, dan menenangkan.',
    characteristics: [
      'Kulit mudah memerah, terasa gatal, perih, atau hangat saat mencoba produk baru.',
      'Reaktif terhadap perubahan cuaca, gesekan berlebih, atau pewangi kuat.',
      'Lapisan pelindung kulit (skin barrier) perlu dijaga dengan ekstra hati-hati.',
    ],
    careNeeds: [
      'Produk bebas pewangi kuat, bebas alkohol pengering, dan ber-pH seimbang.',
      'Kandungan penenang seperti Centella Asiatica, Panthenol, Allantoin, dan Ceramide.',
      'Rutinitas minimalis (tidak terlalu banyak lapisan produk sekaligus).',
    ],
    morningRoutine: [
      'Pembersih wajah sangat lembut (low pH / non-stripping)',
      'Calming toner dengan Centella Asiatica',
      'Pelembap pelindung skin barrier dengan Ceramide',
      'Tabir surya lembut yang nyaman untuk kulit sensitif',
    ],
    nightRoutine: [
      'Pembersih lembut tanpa menggosok wajah terlalu keras',
      'Calming toner atau essence penenang',
      'Serum penenang (Centella / Panthenol)',
      'Pelembap Ceramide untuk membantu memulihkan ketenangan kulit',
    ],
  },
};

// ==================== 2. PERMASALAHAN KULIT ====================
export interface SkinConcernDetail {
  concern: SkinConcern;
  shortDesc: string;
  ingredients: string[];
  usageTips: string;
}

export const SKIN_CONCERN_DETAILS: Record<SkinConcern, SkinConcernDetail> = {
  Jerawat: {
    concern: 'Jerawat',
    shortDesc:
      'Kondisi pori-pori tersumbat oleh sebum berlebih dan kotoran yang memicu benjolan kemerahan.',
    ingredients: ['Salicylic Acid (BHA)', 'Centella Asiatica', 'Tea Tree', 'Niacinamide'],
    usageTips:
      'Gunakan pembersih lembut, hindari memencet jerawat, dan aplikasikan serum penenang atau BHA pada malam hari secara bertahap.',
  },
  Komedo: {
    concern: 'Komedo',
    shortDesc:
      'Penumpukan sebum dan sel kulit mati di pori-pori yang tampak sebagai bintik hitam atau putih kecil.',
    ingredients: ['Salicylic Acid (BHA)', 'Kaolin Clay', 'Niacinamide'],
    usageTips:
      'Lakukan pembersihan wajah menyeluruh di malam hari dan gunakan produk mengandung BHA 2–3 kali seminggu pada area hidung dan dagu.',
  },
  'Kulit kusam': {
    concern: 'Kulit kusam',
    shortDesc:
      'Tampilan kulit yang kurang bercahaya akibat penumpukan sel kulit mati, dehidrasi, atau paparan sinar matahari.',
    ingredients: ['Niacinamide', 'Vitamin C', 'Alpha Arbutin', 'AHA lembut'],
    usageTips:
      'Pastikan kulit terhidrasi dengan baik, gunakan serum pencerah secara rutin, dan wajib memakai tabir surya setiap pagi.',
  },
  'Bekas jerawat': {
    concern: 'Bekas jerawat',
    shortDesc:
      'Noda gelap (PIH) atau kemerahan (PIE) yang tersisa setelah jerawat mereda.',
    ingredients: ['Niacinamide', 'Tranexamic Acid', 'Vitamin C', 'Centella Asiatica'],
    usageTips:
      'Bersabar dengan pemakaian rutin minimal 4–8 minggu, serta lindungi kulit dengan tabir surya agar noda tidak semakin gelap.',
  },
  'Kulit kering': {
    concern: 'Kulit kering',
    shortDesc:
      'Kurangnya kelembapan di lapisan permukaan kulit sehingga terasa kasar, kencang, atau bersisik halus.',
    ingredients: ['Hyaluronic Acid', 'Ceramide', 'Glycerin', 'Squalane'],
    usageTips:
      'Aplikasikan toner dan pelembap saat kulit masih sedikit lembap setelah mencuci muka untuk mengunci kadar air lebih optimal.',
  },
  'Warna kulit tidak merata': {
    concern: 'Warna kulit tidak merata',
    shortDesc:
      'Perbedaan rona warna di beberapa area wajah akibat paparan UV atau bekas peradangan.',
    ingredients: ['Vitamin C', 'Niacinamide', 'Tranexamic Acid', 'UV Filters'],
    usageTips:
      'Kombinasikan serum pencerah pada pagi/malam hari dengan penggunaan ulang tabir surya setiap 2–3 jam saat beraktivitas di luar.',
  },
  'Lapisan pelindung kulit terganggu': {
    concern: 'Lapisan pelindung kulit terganggu',
    shortDesc:
      'Skin barrier melemah sehingga kulit mudah perih, kemerahan, kering, atau terasa sensitif.',
    ingredients: ['Ceramide', 'Panthenol (Vit B5)', 'Centella Asiatica', 'Beta Glucan'],
    usageTips:
      'Hentikan sementara bahan aktif eksfoliasi kuat, kembali ke rutinitas dasar (cleanser lembut, pelembap Ceramide, dan sunscreen).',
  },
};

export const ALL_SKIN_CONCERNS: SkinConcern[] = Object.keys(
  SKIN_CONCERN_DETAILS
) as SkinConcern[];

// ==================== 3. KUESIONER BENTUK WAJAH ====================
export const FACE_SHAPE_QUESTIONS: QuizQuestion[] = [
  {
    id: 'f1',
    question: '1. Bagaimana perbandingan panjang dan lebar wajah Anda?',
    subtitle: 'Lihat wajah lurus ke depan di cermin dengan rambut ditarik ke belakang.',
    options: [
      {
        id: 'f1-balanced',
        label: 'Panjang wajah sedikit lebih panjang dari lebarnya (seimbang)',
        scores: { Oval: 3, Hati: 1 },
      },
      {
        id: 'f1-equal',
        label: 'Panjang dan lebar wajah tampak hampir sama',
        scores: { Bulat: 3, Persegi: 2 },
      },
      {
        id: 'f1-long',
        label: 'Wajah terlihat jelas jauh lebih panjang daripada lebarnya',
        scores: { Panjang: 4 },
      },
      {
        id: 'f1-diamond',
        label: 'Bagian tengah wajah paling lebar, ujung atas dan bawah lebih ramping',
        scores: { Berlian: 3 },
      },
    ],
  },
  {
    id: 'f2',
    question: '2. Bagaimana ukuran lebar dahi Anda?',
    subtitle: 'Bandingkan lebar dahi dengan tulang pipi dan rahang.',
    options: [
      {
        id: 'f2-wide',
        label: 'Dahi adalah bagian yang paling lebar pada wajah',
        scores: { Hati: 3 },
      },
      {
        id: 'f2-same-jaw',
        label: 'Lebar dahi hampir sejajar dengan tulang pipi dan rahang',
        scores: { Persegi: 3, Panjang: 2 },
      },
      {
        id: 'f2-narrow',
        label: 'Dahi tampak lebih sempit dibanding tulang pipi',
        scores: { Berlian: 3 },
      },
      {
        id: 'f2-soft',
        label: 'Lebar dahi proporsional dengan lengkungan lembut',
        scores: { Oval: 2, Bulat: 2 },
      },
    ],
  },
  {
    id: 'f3',
    question: '3. Bagaimana tampilan lebar tulang pipi Anda?',
    subtitle: 'Perhatikan bagian terlebar di area tengah wajah.',
    options: [
      {
        id: 'f3-prominent',
        label: 'Tulang pipi tinggi dan menjadi bagian paling lebar pada wajah',
        scores: { Berlian: 3 },
      },
      {
        id: 'f3-full',
        label: 'Pipi tampak penuh dan membulat lembut',
        scores: { Bulat: 3 },
      },
      {
        id: 'f3-balanced',
        label: 'Tulang pipi sedikit lebih lebar dari dahi dan rahang secara halus',
        scores: { Oval: 3 },
      },
      {
        id: 'f3-aligned',
        label: 'Sejajar dengan garis dahi dan rahang',
        scores: { Persegi: 2, Panjang: 2 },
      },
    ],
  },
  {
    id: 'f4',
    question: '4. Bagaimana bentuk garis rahang Anda?',
    subtitle: 'Amati sudut rahang di bawah telinga hingga menuju dagu.',
    options: [
      {
        id: 'f4-sharp',
        label: 'Tegas, bersudut jelas, dan terlihat kuat',
        scores: { Persegi: 4 },
      },
      {
        id: 'f4-round',
        label: 'Melengkung lembut tanpa sudut tajam',
        scores: { Bulat: 3, Oval: 2 },
      },
      {
        id: 'f4-tapered',
        label: 'Mengecil secara halus ke arah dagu',
        scores: { Hati: 2, Berlian: 2, Oval: 1 },
      },
      {
        id: 'f4-straight',
        label: 'Cukup lurus memanjang ke bawah',
        scores: { Panjang: 3 },
      },
    ],
  },
  {
    id: 'f5',
    question: '5. Bagaimana bentuk dagu Anda?',
    subtitle: 'Lihat bagian paling bawah dari kontur wajah.',
    options: [
      {
        id: 'f5-pointed',
        label: 'Meruncing atau membentuk huruf V yang halus',
        scores: { Hati: 3, Berlian: 2 },
      },
      {
        id: 'f5-rounded',
        label: 'Membulat lembut dan penuh',
        scores: { Bulat: 3 },
      },
      {
        id: 'f5-square',
        label: 'Cenderung rata atau sedikit melebar',
        scores: { Persegi: 3 },
      },
      {
        id: 'f5-oval',
        label: 'Proporsional dengan lengkungan oval yang seimbang',
        scores: { Oval: 3, Panjang: 1 },
      },
    ],
  },
];

export interface FaceShapeProfile {
  shape: FaceShape;
  summary: string;
  characteristics: string[];
  makeupGoal: string;
  techniques: Record<MakeupCategory, string>;
}

export const FACE_SHAPE_PROFILES: Record<FaceShape, FaceShapeProfile> = {
  Oval: {
    shape: 'Oval',
    summary:
      'Bentuk wajah proporsional dengan panjang sedikit lebih besar dari lebar dan garis rahang melengkung halus.',
    characteristics: [
      'Dahi sedikit lebih lebar dari dagu yang membulat halus.',
      'Tulang pipi menjadi bagian terlebar secara alami namun tetap seimbang.',
      'Cocok dengan hampir semua gaya riasan dan bentuk alis.',
    ],
    makeupGoal: 'Menjaga keseimbangan alami wajah dengan teknik makeup yang harmonis.',
    techniques: {
      'Alas bedak': 'Aplikasikan tipis merata dari tengah wajah ke arah luar agar tampilan tetap natural.',
      Bedak: 'Set tipis di area T-zone agar dimensi alami wajah tetap terlihat.',
      'Perona pipi': 'Sapukan lembut pada apple of the cheeks mengarah sedikit ke pelipis.',
      'Pembentukan wajah': 'Gunakan teknik contour ringan di bawah tulang pipi untuk mempertegas dimensi tanpa berlebihan.',
      'Perona mata': 'Bebas bereksperimen dengan gaya natural hingga smokey lembut.',
      Lipstik: 'Cocok dengan warna nude, MLBB (My Lips But Better), hingga warna tegas.',
      'Pensil alis': 'Bentuk alis lengkung lembut (soft arch) untuk mengikuti proporsi wajah.',
    },
  },
  Bulat: {
    shape: 'Bulat',
    summary:
      'Memiliki panjang dan lebar wajah yang hampir sama dengan pipi penuh serta garis rahang melengkung lembut.',
    characteristics: [
      'Area pipi tampak penuh dan lembut.',
      'Garis rahang tidak bersudut tajam.',
      'Dahi dan dagu cenderung membulat.',
    ],
    makeupGoal: 'Memberi ilusi wajah lebih tirus dan memanjang secara halus.',
    techniques: {
      'Alas bedak': 'Gunakan sedikit highlighter atau concealer lebih terang di tengah dahi, hidung, dan dagu.',
      Bedak: 'Fokuskan bedak di area T-zone agar pusat wajah tampak rapi.',
      'Perona pipi': 'Aplikasikan perona pipi secara diagonal dari tengah pipi mengarah ke atas pelipis.',
      'Pembentukan wajah': 'Teknik contour pada sisi luar wajah (pelipis, bawah tulang pipi diagonal, dan tepi rahang) untuk memberi efek tirus.',
      'Perona mata': 'Berikan sedikit bayangan memanjang di sudut luar mata untuk efek mata lebih terangkat.',
      Lipstik: 'Warna berry, rose, atau ombre lips membantu menarik fokus ke tengah wajah.',
      'Pensil alis': 'Bentuk alis sedikit bersudut (high soft arch) agar wajah tampak lebih berdimensi.',
    },
  },
  Persegi: {
    shape: 'Persegi',
    summary:
      'Memiliki lebar dahi, tulang pipi, dan rahang yang hampir sejajar dengan garis rahang yang tegas.',
    characteristics: [
      'Sudut rahang terlihat jelas dan berstruktur kuat.',
      'Dahi cenderung lebar dan sejajar dengan bagian bawah wajah.',
      'Dagu tampak lebih rata.',
    ],
    makeupGoal: 'Melembutkan sudut rahang dan dahi agar tampilan lebih feminin dan halus.',
    techniques: {
      'Alas bedak': 'Ratakan secara halus, lalu beri sentuhan terang di tengah dahi dan dagu.',
      Bedak: 'Gunakan bedak tipis bertekstur halus agar kulit tampak lembut.',
      'Perona pipi': 'Sapukan perona pipi membulat lembut pada tulang pipi untuk menyeimbangkan sudut rahang.',
      'Pembentukan wajah': 'Contour lembut pada sudut rahang dan tepi atas dahi untuk melembutkan garis tegas.',
      'Perona mata': 'Pilih warna hangat dengan bauran lembut di lipatan mata.',
      Lipstik: 'Pilih warna lembut seperti dusty rose, peach, atau satin finish agar kesan wajah lebih manis.',
      'Pensil alis': 'Bentuk alis melengkung halus tanpa sudut yang terlalu tajam.',
    },
  },
  Hati: {
    shape: 'Hati',
    summary:
      'Dahi menjadi bagian paling lebar dan wajah mengecil secara anggun menuju dagu yang lebih runcing.',
    characteristics: [
      'Dahi lebar dengan garis rambut kadang membentuk lekukan halus.',
      'Tulang pipi tampak jelas.',
      'Dagu kecil dan meruncing.',
    ],
    makeupGoal: 'Menyeimbangkan lebar dahi dengan bagian bawah wajah yang lebih ramping.',
    techniques: {
      'Alas bedak': 'Ratakan alas bedak dan hindari mencerahkan area dahi secara berlebihan.',
      Bedak: 'Set ringan di seluruh wajah terutama area T-zone.',
      'Perona pipi': 'Aplikasikan di bawah puncak tulang pipi ke arah telinga secara horizontal lembut.',
      'Pembentukan wajah': 'Contour tipis di sisi kanan-kiri dahi dan pelipis untuk menyeimbangkan lebar dahi.',
      'Perona mata': 'Tonjolkan riasan mata lembut karena bagian atas wajah adalah daya tarik utama.',
      Lipstik: 'Gunakan warna cerah atau sedikit glossy untuk memberi volume pada bagian bawah wajah.',
      'Pensil alis': 'Bentuk alis melengkung alami yang tidak terlalu panjang ke samping.',
    },
  },
  Berlian: {
    shape: 'Berlian',
    summary:
      'Tulang pipi tinggi dan paling lebar, sementara dahi dan dagu tampak lebih sempit.',
    characteristics: [
      'Tulang pipi menonjol sebagai pusat perhatian wajah.',
      'Dahi dan garis rahang lebih sempit.',
      'Dagu cenderung meruncing.',
    ],
    makeupGoal: 'Melembutkan lebar tulang pipi dan memberi kesan sedikit lebih lebar pada dahi serta rahang.',
    techniques: {
      'Alas bedak': 'Aplikasikan concealer lebih terang di dahi dan area rahang bawah.',
      Bedak: 'Fokuskan bedak di bagian tengah wajah.',
      'Perona pipi': 'Sapukan perona pipi di bagian depan pipi (apple of cheeks) tanpa menarik terlalu ke samping.',
      'Pembentukan wajah': 'Contour ringan tepat di puncak sisi luar tulang pipi untuk menyeimbangkan proporsi.',
      'Perona mata': 'Gunakan shimmer lembut di kelopak mata untuk memperluas kesan area mata.',
      Lipstik: 'Warna satin atau glossy rose membantu menyeimbangkan bagian bawah wajah.',
      'Pensil alis': 'Bentuk alis melengkung lembut agar dahi tampak sedikit lebih lebar.',
    },
  },
  Panjang: {
    shape: 'Panjang',
    summary:
      'Wajah terlihat lebih panjang daripada lebarnya dengan dahi, pipi, dan rahang yang relatif sejajar.',
    characteristics: [
      'Panjang vertikal wajah lebih dominan.',
      'Pipi cenderung ramping dan tidak terlalu penuh.',
      'Dahi dan dagu tampak memanjang.',
    ],
    makeupGoal: 'Memberi ilusi wajah lebih penuh dan memendekkan proporsi vertikal secara halus.',
    techniques: {
      'Alas bedak': 'Ratakan alas bedak dengan fokus kecerahan di bagian tengah pipi.',
      Bedak: 'Set ringan tanpa menambah kilap berlebih di ujung dagu.',
      'Perona pipi': 'Aplikasikan perona pipi secara horizontal melintasi tulang pipi dan sedikit di batang hidung.',
      'Pembentukan wajah': 'Contour lembut di garis rambut atas dahi dan ujung bawah dagu untuk memendekkan ilusi panjang wajah.',
      'Perona mata': 'Aplikasikan eyeshadow melebar ke samping untuk memberi kesan lebar horizontal.',
      Lipstik: 'Pilih warna hangat atau peach-rose yang penuh agar fokus tertuju ke tengah wajah.',
      'Pensil alis': 'Bentuk alis cenderung lurus (straight soft brow) agar wajah tampak lebih proporsional.',
    },
  },
};

// ==================== 4. WARNA MAKEUP BERDASARKAN TONE & UNDERTONE ====================
export interface ColorRecommendation {
  foundationHint: string;
  blushShades: string[];
  lipstickShades: string[];
  eyeshadowShades: string[];
}

export function getMakeupColorRecommendation(
  skinTone: SkinTone = 'Kuning Langsat (Light-Medium)',
  undertone: Undertone = 'Hangat (Warm)'
): ColorRecommendation {
  const undertoneMap: Record<Undertone, Omit<ColorRecommendation, 'foundationHint'>> = {
    'Sejuk (Cool)': {
      blushShades: ['Soft Rose', 'Cool Pink', 'Mauve Berry'],
      lipstickShades: ['Dusty Rose', 'Berry Plum', 'Pink Mauve'],
      eyeshadowShades: ['Taupe', 'Soft Mauve', 'Rose Gold', 'Charcoal Lembut'],
    },
    'Hangat (Warm)': {
      blushShades: ['Peach Hangat', 'Coral Lembut', 'Apricot'],
      lipstickShades: ['Terracotta', 'Warm Nude', 'Brick Rose', 'Peach Caramel'],
      eyeshadowShades: ['Warm Brown', 'Bronze', 'Champagne Gold', 'Terracotta'],
    },
    'Netral (Neutral)': {
      blushShades: ['Rose Peach', 'Nude Pink', 'Dusty Coral'],
      lipstickShades: ['MLBB Rose', 'Soft Mauve', 'Warm Rose', 'Nude Brown'],
      eyeshadowShades: ['Soft Brown', 'Rosewood', 'Champagne', 'Bronze Lembut'],
    },
  };

  const toneHintMap: Record<SkinTone, string> = {
    'Terang (Fair)':
      'Pilih shade paling terang dengan kode sesuai undertone (misalnya Ivory/Porcelain untuk Cool atau Light Warm untuk Warm).',
    'Kuning Langsat (Light-Medium)':
      'Pilih shade Light hingga Medium dengan sentuhan keemasan atau netral agar menyatu alami tanpa terlihat abu-abu.',
    'Sawo Matang (Medium-Tan)':
      'Pilih shade Medium-Tan hingga Tan dengan pigmen hangat atau netral-emas agar kulit tampak cerah alami.',
    'Gelap (Deep)':
      'Pilih shade Deep/Rich dengan kedalaman pigmen yang sesuai undertone agar tidak tampak pucat atau keabu-abuan.',
  };

  return {
    foundationHint: toneHintMap[skinTone],
    ...undertoneMap[undertone],
  };
}

// ==================== 5. ARTIKEL & TIPS KECANTIKAN ====================
export const BEAUTY_ARTICLES: BeautyArticle[] = [
  {
    id: 'art-1',
    title: 'Urutan Skincare Dasar yang Ramah untuk Pemula',
    category: 'Skincare Dasar',
    readTime: '3 menit baca',
    summary:
      'Tidak perlu langsung memakai 10 produk. Mulailah dari 3 langkah inti: bersihkan, lembapkan, dan lindungi.',
    tips: [
      'Pagi hari: Pembersih wajah lembut → Pelembap → Tabir surya minimal SPF 30.',
      'Malam hari: Pembersih wajah → Toner/Serum sesuai kebutuhan → Pelembap.',
      'Kenalkan satu produk baru setiap 1–2 minggu agar mudah melihat kecocokan kulit.',
    ],
  },
  {
    id: 'art-2',
    title: 'Cara Menentukan Undertone Kulit Secara Praktis',
    category: 'Tips Makeup',
    readTime: '2 menit baca',
    summary:
      'Mengetahui undertone membantu kamu memilih warna lipstik dan alas bedak yang membuat wajah tampak lebih cerah.',
    tips: [
      'Lihat warna pembuluh darah di pergelangan tangan di bawah cahaya alami.',
      'Tampak kebiruan/ungu mengarah ke Sejuk (Cool); kehijauan mengarah ke Hangat (Warm); campuran keduanya cenderung Netral.',
      'Perhatikan perhiasan: emas biasanya menyatu dengan Warm, perak dengan Cool, dan keduanya cocok untuk Netral.',
    ],
  },
  {
    id: 'art-3',
    title: 'Mengenal Pentingnya Menjaga Skin Barrier',
    category: 'Kesehatan Kulit',
    readTime: '3 menit baca',
    summary:
      'Lapisan pelindung kulit yang sehat membuat kulit terasa kenyal, tidak mudah kemerahan, dan menyerap skincare lebih baik.',
    tips: [
      'Hindari mencuci wajah terlalu sering dengan air panas.',
      'Jangan menggabungkan terlalu banyak produk eksfoliasi dalam satu waktu.',
      'Pilih kandungan seperti Ceramide, Panthenol, dan Centella Asiatica saat kulit terasa sensitif.',
    ],
  },
];
