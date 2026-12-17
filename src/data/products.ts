import type { Product } from '../types';

export const PRODUCTS: Product[] = [
  // ==================== SKINCARE ====================
  {
    id: 'sk-wardah-cleanser',
    name: 'Perfect Bright Creamy Foam Bright + Oil Control',
    brand: 'Wardah',
    type: 'skincare',
    category: 'Pembersih wajah',
    price: 32000,
    description:
      'Pembersih wajah bertekstur lembut dengan kombinasi 4 jenis beri dan kaolin clay untuk membantu membersihkan minyak berlebih serta kotoran tanpa terasa kasar.',
    keyIngredients: ['Niacinamide', 'Kaolin Clay', '4x Bright Berries'],
    benefits: [
      'Membantu mengangkat minyak berlebih di area T-zone',
      'Membantu menjaga tampilan kulit tetap segar dan cerah',
    ],
    usage:
      'Busakan secukupnya dengan air, pijat lembut pada wajah yang basah selama 30 detik, lalu bilas hingga bersih. Gunakan pagi dan malam.',
    suitableSkinTypes: ['Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Normal'],
    targetConcerns: ['Kulit kusam', 'Komedo'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#F3C6D7',
  },
  {
    id: 'sk-npure-cleanser',
    name: 'Centella Asiatica Face Wash',
    brand: 'NPURE',
    type: 'skincare',
    category: 'Pembersih wajah',
    price: 89000,
    description:
      'Pembersih wajah berformula lembut dengan ekstrak daun Centella Asiatica asli yang membantu menenangkan kulit rentan berjerawat dan kemerahan.',
    keyIngredients: ['Centella Asiatica', 'Niacinamide', 'Green Tea'],
    benefits: [
      'Membersihkan pori-pori secara lembut tanpa membuat kulit terasa tertarik',
      'Membantu menenangkan kulit yang kemerahan',
    ],
    usage:
      'Basahi wajah, usapkan sabun secukupnya dengan gerakan memutar lembut, kemudian bilas dengan air bersih. Cocok untuk pagi dan malam.',
    suitableSkinTypes: ['Kulit Sensitif', 'Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Normal'],
    targetConcerns: ['Jerawat', 'Lapisan pelindung kulit terganggu'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#D6E8D5',
  },
  {
    id: 'sk-g2g-cleanser',
    name: 'Blueberry Ceramide Low pH Gel Cleanser',
    brand: 'Glad2Glow (G2G)',
    type: 'skincare',
    category: 'Pembersih wajah',
    price: 39000,
    description:
      'Pembersih wajah bertekstur gel dengan pH seimbang yang diperkaya ekstrak Blueberry dan Ceramide untuk membersihkan wajah tanpa merusak lapisan pelindung kulit.',
    keyIngredients: ['Ceramide', 'Blueberry Extract', 'Centella Asiatica'],
    benefits: [
      'Membersihkan kotoran dan minyak dengan lembut tanpa rasa tertarik',
      'Membantu menjaga kelembapan dan ketenangan skin barrier',
    ],
    usage:
      'Basahi wajah, busakan secukupnya di telapak tangan, pijat lembut ke seluruh wajah lalu bilas dengan air bersih.',
    suitableSkinTypes: ['Kulit Sensitif', 'Kulit Kering', 'Kulit Normal', 'Kulit Kombinasi'],
    targetConcerns: ['Lapisan pelindung kulit terganggu', 'Kulit kering'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#E5DDF5',
  },
  {
    id: 'sk-avoskin-toner',
    name: 'Miraculous Refining Toner',
    brand: 'Avoskin',
    type: 'skincare',
    category: 'Toner',
    price: 189000,
    description:
      'Toner eksfoliasi lembut dari merek lokal Avoskin dengan kombinasi AHA, BHA, PHA, Niacinamide, dan Tea Tree untuk membantu merawat tekstur kulit dan pori-pori.',
    keyIngredients: ['AHA 5%', 'BHA 1%', 'PHA 2%', 'Niacinamide', 'Tea Tree'],
    benefits: [
      'Membantu mengangkat sel kulit mati penyebab kulit kusam dan komedo',
      'Membantu merawat tampilan pori-pori dan bekas jerawat',
    ],
    usage:
      'Gunakan pada malam hari 2–3 kali seminggu menggunakan kapas, lalu lanjutkan dengan pelembap.',
    suitableSkinTypes: ['Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Normal'],
    targetConcerns: ['Komedo', 'Kulit kusam', 'Bekas jerawat', 'Jerawat'],
    warning:
      'Mengandung AHA/BHA; gunakan maksimal 2–3 kali seminggu pada malam hari dan wajib pakai tabir surya di pagi hari.',
    routineTime: ['malam'],
    accentColor: '#E6E2DC',
  },
  {
    id: 'sk-avoskin-serum',
    name: 'Your Skin Bae Niacinamide 12% + Centella Asiatica',
    brand: 'Avoskin',
    type: 'skincare',
    category: 'Serum',
    price: 139000,
    description:
      'Serum lokal unggulan dengan Niacinamide dan Centella Asiatica untuk membantu mencerahkan kulit kusam sekaligus menenangkan kulit.',
    keyIngredients: ['Niacinamide 12%', 'Centella Asiatica'],
    benefits: [
      'Membantu menyamarkan noda gelap bekas jerawat dan warna kulit tidak merata',
      'Membantu menjaga tampilan pori-pori tetap rapi',
    ],
    usage:
      'Oleskan beberapa tetes ke wajah setelah toner pada pagi dan malam hari sebelum pelembap.',
    suitableSkinTypes: ['Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Normal'],
    targetConcerns: ['Kulit kusam', 'Bekas jerawat', 'Warna kulit tidak merata'],
    warning:
      'Untuk pemula atau kulit sensitif, lakukan uji tempel (patch test) terlebih dahulu.',
    routineTime: ['pagi', 'malam'],
    accentColor: '#F3D4E0',
  },
  {
    id: 'sk-g2g-serum',
    name: 'Pomegranate 10% Niacinamide Power Bright Serum',
    brand: 'Glad2Glow (G2G)',
    type: 'skincare',
    category: 'Serum',
    price: 45000,
    description:
      'Serum pencerah ringan dengan ekstrak buah delima (Pomegranate) dan Niacinamide yang nyaman digunakan remaja dan dewasa muda setiap hari.',
    keyIngredients: ['Niacinamide 10%', 'Pomegranate Extract', 'Alpha Arbutin'],
    benefits: [
      'Membantu meratakan warna kulit yang tampak kusam',
      'Membantu menyamarkan noda bekas jerawat dengan tekstur cepat meresap',
    ],
    usage:
      'Teteskan 2–3 tetes pada wajah yang bersih setelah toner, ratakan pagi dan malam.',
    suitableSkinTypes: ['Kulit Normal', 'Kulit Kombinasi', 'Kulit Berminyak', 'Kulit Kering'],
    targetConcerns: ['Kulit kusam', 'Warna kulit tidak merata', 'Bekas jerawat'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#F8DCE8',
  },
  {
    id: 'sk-g2g-moisturizer',
    name: 'Blueberry 5% Ceramide Barrier Repair Moisturizer',
    brand: 'Glad2Glow (G2G)',
    type: 'skincare',
    category: 'Pelembap',
    price: 42000,
    description:
      'Pelembap gel-krim ringan yang populer untuk membantu menjaga lapisan pelindung kulit (skin barrier) dengan sensasi sejuk dan tidak lengket.',
    keyIngredients: ['5% Ceramide', 'Blueberry Extract', 'Centella Asiatica'],
    benefits: [
      'Membantu melembapkan kulit kering dan menenangkan kemerahan',
      'Membantu merawat lapisan pelindung kulit yang terganggu',
    ],
    usage:
      'Ambil secukupnya dan ratakan pada wajah serta leher setelah serum pada pagi dan malam hari.',
    suitableSkinTypes: ['Kulit Sensitif', 'Kulit Kering', 'Kulit Normal', 'Kulit Kombinasi'],
    targetConcerns: ['Lapisan pelindung kulit terganggu', 'Kulit kering'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#E5DFF6',
  },
  {
    id: 'sk-emina-cleanser',
    name: 'Dot Burst Face Wash Aloe Vera',
    brand: 'Emina',
    type: 'skincare',
    category: 'Pembersih wajah',
    price: 26000,
    description:
      'Sabun cuci muka ringan untuk remaja dan dewasa muda dengan ekstrak lidah buaya yang menjaga kelembapan alami kulit.',
    keyIngredients: ['Aloe Vera Extract', 'Glycerin', 'Mild Surfactant'],
    benefits: [
      'Membantu membersihkan debu harian dengan lembut',
      'Menjaga kulit tetap lembap dan nyaman setelah mencuci wajah',
    ],
    usage:
      'Tuangkan ke telapak tangan, beri sedikit air hingga berbusa ringan, usapkan merata pada wajah lalu bilas.',
    suitableSkinTypes: ['Kulit Kering', 'Kulit Normal', 'Kulit Sensitif'],
    targetConcerns: ['Kulit kering', 'Lapisan pelindung kulit terganggu'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#F8DCE8',
  },
  {
    id: 'sk-npure-toner',
    name: 'Cica Beat The Sun & Calm Toner',
    brand: 'NPURE',
    type: 'skincare',
    category: 'Toner',
    price: 95000,
    description:
      'Hydrating toner dengan kandungan Centella Asiatica yang membantu menyeimbangkan pH kulit dan memberikan rasa sejuk setelah membersihkan wajah.',
    keyIngredients: ['Centella Asiatica', 'Niacinamide', 'Tranexamic Acid'],
    benefits: [
      'Membantu menghidrasi dan menenangkan kulit',
      'Menyiapkan kulit agar penyerapan serum lebih optimal',
    ],
    usage:
      'Tuangkan ke kapas atau telapak tangan yang bersih, tepuk-tepuk lembut pada wajah dan leher hingga meresap.',
    suitableSkinTypes: ['Kulit Sensitif', 'Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Normal'],
    targetConcerns: ['Jerawat', 'Bekas jerawat', 'Lapisan pelindung kulit terganggu'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#DCECE2',
  },
  {
    id: 'sk-whitelab-toner',
    name: 'Brightening Face Toner',
    brand: 'Whitelab',
    type: 'skincare',
    category: 'Toner',
    price: 48000,
    description:
      'Toner penyegar dengan Niacinamide dan HyaluComplex-10 yang membantu merawat kulit kusam sekaligus menjaga kelembapan.',
    keyIngredients: ['Niacinamide', 'HyaluComplex-10', 'Collagen'],
    benefits: [
      'Membantu menyegarkan kulit dan mengurangi tampilan kusam',
      'Membantu menjaga kehalusan dan hidrasi kulit',
    ],
    usage:
      'Aplikasikan menggunakan kapas atau tangan setelah mencuci wajah pada pagi dan malam hari.',
    suitableSkinTypes: ['Kulit Normal', 'Kulit Kering', 'Kulit Kombinasi'],
    targetConcerns: ['Kulit kusam', 'Warna kulit tidak merata', 'Kulit kering'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#F5EBDD',
  },
  {
    id: 'sk-somethinc-serum-niacinamide',
    name: '5% Niacinamide + Moisture Sabi Beet Serum',
    brand: 'Somethinc',
    type: 'skincare',
    category: 'Serum',
    price: 89000,
    description:
      'Serum harian berkadar Niacinamide 5% yang ramah bagi pemula dan kulit sensitif untuk membantu meratakan warna kulit serta menjaga kelembapan.',
    keyIngredients: ['Niacinamide 5%', 'SabiWhite', 'Beet Extract'],
    benefits: [
      'Membantu menyamarkan noda bekas jerawat secara bertahap',
      'Membantu mencerahkan tampilan kulit kusam dan menjaga skin barrier',
    ],
    usage:
      'Teteskan 3–5 tetes serum ke telapak tangan, ratakan ke seluruh wajah setelah toner. Gunakan pagi dan malam.',
    suitableSkinTypes: ['Kulit Normal', 'Kulit Kombinasi', 'Kulit Sensitif', 'Kulit Berminyak'],
    targetConcerns: ['Kulit kusam', 'Bekas jerawat', 'Warna kulit tidak merata'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#F8DCE8',
  },
  {
    id: 'sk-azarine-serum-acne',
    name: 'Acne Spot & Pore Clarifying Serum',
    brand: 'Azarine',
    type: 'skincare',
    category: 'Serum',
    price: 59000,
    description:
      'Serum ringan yang diformulasikan dengan Salicylic Acid dan Centella untuk membantu merawat kulit berjerawat dan mengurangi tampilan komedo.',
    keyIngredients: ['Salicylic Acid (BHA)', 'Centella Asiatica', 'Tea Tree'],
    benefits: [
      'Membantu membersihkan pori-pori tersumbat penyebab komedo',
      'Membantu meredakan jerawat aktif dengan lembut',
    ],
    usage:
      'Gunakan 2–3 tetes pada malam hari setelah toner. Hindari pemakaian bersamaan dengan eksfoliator kuat lainnya.',
    suitableSkinTypes: ['Kulit Berminyak', 'Kulit Kombinasi'],
    targetConcerns: ['Jerawat', 'Komedo'],
    warning:
      'Mengandung BHA; gunakan tabir surya pada pagi hari dan hentikan pemakaian bila terjadi iritasi.',
    routineTime: ['malam'],
    accentColor: '#E8EFE6',
  },
  {
    id: 'sk-hanasui-serum-vitc',
    name: 'Power Bright Serum',
    brand: 'Hanasui',
    type: 'skincare',
    category: 'Serum',
    price: 29000,
    description:
      'Serum terjangkau dengan kombinasi Advance Niacinamide dan Vitamin C turunan lembut untuk membantu merawat kecerahan kulit.',
    keyIngredients: ['Advance Niacinamide', 'Vitamin C', 'Fision GlowPlex'],
    benefits: [
      'Membantu menyamarkan tampilan warna kulit yang tidak merata',
      'Memberikan tampilan kulit lebih segar dan bercahaya',
    ],
    usage:
      'Oleskan 2–3 tetes secara merata pada wajah dan leher sebelum pelembap pada pagi dan malam hari.',
    suitableSkinTypes: ['Kulit Normal', 'Kulit Kering', 'Kulit Kombinasi'],
    targetConcerns: ['Kulit kusam', 'Warna kulit tidak merata', 'Bekas jerawat'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#FCE6D8',
  },
  {
    id: 'sk-somethinc-moisturizer',
    name: 'Ceramic Skin Saviour Moisturizer Gel',
    brand: 'Somethinc',
    type: 'skincare',
    category: 'Pelembap',
    price: 169000,
    description:
      'Pelembap gel-krim dengan 9 bahan aktif pendukung lapisan pelindung kulit seperti Ceramide, Hydrolyzed Marine Collagen, dan Palmitoyl Tripeptide.',
    keyIngredients: ['Ceramide NP', 'Hydrolyzed Algae', 'Bisabolol'],
    benefits: [
      'Membantu mengunci kelembapan hingga berjam-jam tanpa rasa lengket',
      'Mendukung pemulihan lapisan pelindung kulit yang terganggu',
    ],
    usage:
      'Ambil secukupnya menggunakan spatula, ratakan pada wajah dan leher setelah serum pada pagi dan malam hari.',
    suitableSkinTypes: ['Kulit Kering', 'Kulit Sensitif', 'Kulit Normal', 'Kulit Kombinasi'],
    targetConcerns: ['Kulit kering', 'Lapisan pelindung kulit terganggu'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#F3D9E5',
  },
  {
    id: 'sk-emina-moisturizer',
    name: 'Water Barrier Balancing Gel',
    brand: 'Emina',
    type: 'skincare',
    category: 'Pelembap',
    price: 38000,
    description:
      'Pelembap bertekstur water-gel ringan yang cepat meresap, ideal untuk kulit berminyak maupun kombinasi agar tetap terhidrasi tanpa kilap berlebih.',
    keyIngredients: ['Ceramide', '2.5% Beta Glucan', 'Hyaluronic Acid'],
    benefits: [
      'Memberikan hidrasi ringan yang menyegarkan',
      'Membantu menjaga keseimbangan kadar air dan minyak kulit',
    ],
    usage:
      'Aplikasikan merata pada wajah setelah serum pada pagi dan malam hari.',
    suitableSkinTypes: ['Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Normal'],
    targetConcerns: ['Lapisan pelindung kulit terganggu', 'Jerawat'],
    routineTime: ['pagi', 'malam'],
    accentColor: '#E5EEF8',
  },
  {
    id: 'sk-azarine-sunscreen',
    name: 'Hydrasoothe Sunscreen Gel SPF 45 PA++++',
    brand: 'Azarine',
    type: 'skincare',
    category: 'Tabir surya',
    price: 65000,
    description:
      'Tabir surya bertekstur gel berbasis air yang sangat ringan, tanpa white cast, serta diperkaya ekstrak alami untuk menenangkan kulit.',
    keyIngredients: ['Aloe Vera', 'Green Tea', 'Propolis', 'Pomegranate'],
    benefits: [
      'Melindungi kulit dari paparan sinar UVA dan UVB harian',
      'Terasa sejuk dan nyaman tanpa menyumbat pori-pori',
    ],
    usage:
      'Gunakan sebanyak dua ruas jari pada tahap akhir skincare pagi, 15 menit sebelum beraktivitas di luar ruangan. Ulangi setiap 2–3 jam bila perlu.',
    suitableSkinTypes: ['Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Normal', 'Kulit Sensitif'],
    targetConcerns: ['Jerawat', 'Bekas jerawat', 'Kulit kusam'],
    routineTime: ['pagi'],
    accentColor: '#E6F2EA',
  },
  {
    id: 'sk-wardah-sunscreen',
    name: 'UV Shield Aqua Fresh Essence SPF 50 PA++++',
    brand: 'Wardah',
    type: 'skincare',
    category: 'Tabir surya',
    price: 62000,
    description:
      'Tabir surya bertekstur essence segar dengan Aquafused Technology yang memberikan perlindungan optimal sekaligus menjaga kelembapan kulit.',
    keyIngredients: ['Bisabolol', 'Aquafused Technology', 'UV Filters'],
    benefits: [
      'Memberikan perlindungan tinggi terhadap sinar matahari',
      'Membantu menjaga kulit kering dan normal tetap lembap sepanjang hari',
    ],
    usage:
      'Oleskan merata dua ruas jari ke wajah dan leher setiap pagi sebelum makeup atau beraktivitas.',
    suitableSkinTypes: ['Kulit Kering', 'Kulit Normal', 'Kulit Sensitif'],
    targetConcerns: ['Kulit kering', 'Warna kulit tidak merata', 'Kulit kusam'],
    routineTime: ['pagi'],
    accentColor: '#FBEBD7',
  },

  // ==================== MAKEUP ====================
  {
    id: 'mk-makeover-foundation',
    name: 'Powerstay Weightless Liquid Foundation',
    brand: 'Make Over',
    type: 'makeup',
    category: 'Alas bedak',
    price: 175000,
    description:
      'Alas bedak cair bertekstur ringan dengan hasil akhir matte-satin yang natural dan daya tutup medium hingga buildable.',
    keyIngredients: ['Micro-Fine Powder', 'SPF 30 PA+++', 'Skin Conditioning Agent'],
    benefits: [
      'Menyamarkan warna kulit tidak merata tanpa terasa berat',
      'Tahan lama untuk aktivitas seharian di iklim tropis',
    ],
    usage:
      'Kocok botol, tuangkan 1–2 pump, lalu baurkan merata menggunakan spons lembap atau kuas foundation.',
    suitableSkinTypes: ['Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Normal'],
    targetConcerns: ['Warna kulit tidak merata', 'Bekas jerawat'],
    suitableUndertones: ['Hangat (Warm)', 'Netral (Neutral)', 'Sejuk (Cool)'],
    accentColor: '#F1DDD2',
  },
  {
    id: 'mk-wardah-cushion',
    name: 'Colorfit Perfect Glow Cushion',
    brand: 'Wardah',
    type: 'makeup',
    category: 'Alas bedak',
    price: 115000,
    description:
      'Cushion alas bedak praktis dengan efek sehat bercahaya (healthy glow) yang cocok untuk pemula dan penggunaan sehari-hari.',
    keyIngredients: ['Glow-Perfecting Pigment', 'Centella', 'SPF 33 PA++'],
    benefits: [
      'Memberikan tampilan kulit lembap dan halus secara instan',
      'Praktis dibawa dan mudah diaplikasikan ulang',
    ],
    usage:
      'Tekan puff secara perlahan pada bantalan cushion, lalu tepuk-tepuk merata dari tengah wajah ke arah luar.',
    suitableSkinTypes: ['Kulit Kering', 'Kulit Normal', 'Kulit Sensitif'],
    targetConcerns: ['Kulit kusam', 'Kulit kering'],
    suitableUndertones: ['Hangat (Warm)', 'Netral (Neutral)'],
    accentColor: '#F8DCE8',
  },
  {
    id: 'mk-luxcrime-powder',
    name: 'Blur & Cover Two Way Cake',
    brand: 'Luxcrime',
    type: 'makeup',
    category: 'Bedak',
    price: 129000,
    description:
      'Bedak padat dengan efek soft-focus yang membantu menyamarkan tampilan pori-pori dan mengontrol kilap wajah.',
    keyIngredients: ['UV Protection', 'Vitamin E', 'Squalane'],
    benefits: [
      'Memberikan hasil akhir halus seperti filter lembut',
      'Membantu menahan minyak di area T-zone tanpa terlihat dempul',
    ],
    usage:
      'Aplikasikan menggunakan puff untuk daya tutup lebih tinggi atau kuas bedak untuk hasil lebih tipis.',
    suitableSkinTypes: ['Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Normal'],
    targetConcerns: ['Komedo', 'Warna kulit tidak merata'],
    suitableUndertones: ['Hangat (Warm)', 'Netral (Neutral)', 'Sejuk (Cool)'],
    accentColor: '#F5EBDD',
  },
  {
    id: 'mk-esqa-blush',
    name: 'Wonder Woman / Radiant Cheek Blush',
    brand: 'ESQA',
    type: 'makeup',
    category: 'Perona pipi',
    price: 115000,
    description:
      'Perona pipi bertekstur halus dan mudah dibaurkan untuk memberikan rona segar alami pada tulang pipi.',
    keyIngredients: ['Micro-Milled Pigment', 'Vitamin E'],
    benefits: [
      'Warna mudah dibangun dari tipis hingga tegas',
      'Tersedia dalam pilihan warna peach hangat hingga rose sejuk',
    ],
    usage:
      'Sapukan tipis pada bagian pipi menggunakan kuas blush sesuai teknik bentuk wajah Anda.',
    suitableSkinTypes: ['Kulit Normal', 'Kulit Berminyak', 'Kulit Kering', 'Kulit Kombinasi', 'Kulit Sensitif'],
    targetConcerns: ['Kulit kusam'],
    suitableUndertones: ['Sejuk (Cool)', 'Hangat (Warm)', 'Netral (Neutral)'],
    accentColor: '#F5C9D8',
  },
  {
    id: 'mk-esqa-contour',
    name: 'Bronzer & Contour Sculpting Duo',
    brand: 'ESQA',
    type: 'makeup',
    category: 'Pembentukan wajah',
    price: 135000,
    description:
      'Palet pembentukan wajah dengan warna netral-hangat yang tidak terlihat keabu-abuan atau terlalu oranye untuk kulit perempuan Indonesia.',
    keyIngredients: ['Silica', 'Jojoba Esters', 'Vitamin E'],
    benefits: [
      'Membantu memberi dimensi alami pada tulang pipi, rahang, dan dahi',
      'Mudah dibaurkan tanpa meninggalkan garis tegas',
    ],
    usage:
      'Ambil sedikit produk dengan kuas miring, ketuk kelebihan bubuk, lalu baurkan pada area bayangan sesuai bentuk wajah.',
    suitableSkinTypes: ['Kulit Normal', 'Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Kering'],
    targetConcerns: [],
    suitableUndertones: ['Hangat (Warm)', 'Netral (Neutral)', 'Sejuk (Cool)'],
    accentColor: '#E8D5C4',
  },
  {
    id: 'mk-luxcrime-eyeshadow',
    name: 'Ultra Dreamy Eyeshadow Palette',
    brand: 'Luxcrime',
    type: 'makeup',
    category: 'Perona mata',
    price: 149000,
    description:
      'Palet perona mata dengan kombinasi warna matte lembut dan shimmer elegan bernuansa cokelat mawar hingga emas hangat.',
    keyIngredients: ['Mineral Pigments', 'Dimethicone', 'Vitamin E'],
    benefits: [
      'Cocok untuk tampilan riasan natural harian maupun acara spesial',
      'Minim fallout dan mudah dibaurkan oleh pemula',
    ],
    usage:
      'Sapukan warna transisi matte di lipatan mata, tambahkan warna lebih gelap di sudut luar, dan shimmer di tengah kelopak.',
    suitableSkinTypes: ['Kulit Normal', 'Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Kering', 'Kulit Sensitif'],
    targetConcerns: [],
    suitableUndertones: ['Hangat (Warm)', 'Netral (Neutral)', 'Sejuk (Cool)'],
    accentColor: '#EBD3DC',
  },
  {
    id: 'mk-purbasari-lipstick',
    name: 'Color Matte Lipstick',
    brand: 'Purbasari',
    type: 'makeup',
    category: 'Lipstik',
    price: 38000,
    description:
      'Lipstik matte klasik kebanggaan lokal dengan formula ringan yang mengandung pelembap sehingga nyaman di bibir.',
    keyIngredients: ['Vitamin E', 'Castor Oil', 'Beeswax'],
    benefits: [
      'Warna nyata dalam satu kali pulas',
      'Tidak mudah membuat bibir terasa pecah-pecah',
    ],
    usage:
      'Aplikasikan langsung pada bibir yang bersih atau gunakan teknik ombre bersama lip tint.',
    suitableSkinTypes: ['Kulit Normal', 'Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Kering', 'Kulit Sensitif'],
    targetConcerns: [],
    suitableUndertones: ['Hangat (Warm)', 'Netral (Neutral)', 'Sejuk (Cool)'],
    accentColor: '#E4A0B7',
  },
  {
    id: 'mk-hanasui-lipcream',
    name: 'Mattedorable Lip Cream Boba Edition',
    brand: 'Hanasui',
    type: 'makeup',
    category: 'Lipstik',
    price: 31000,
    description:
      'Lip cream bertekstur beludru lembut dengan pilihan warna nude, mauve, hingga terracotta yang sesuai dengan beragam warna kulit Indonesia.',
    keyIngredients: ['Olive Oil', 'Vitamin E'],
    benefits: [
      'Hasil velvet matte yang ringan dan nyaman sepanjang hari',
      'Harga ramah di kantong pelajar dan mahasiswa',
    ],
    usage:
      'Pulaskan aplikator dari tengah bibir ke arah sudut, tunggu beberapa detik hingga set.',
    suitableSkinTypes: ['Kulit Normal', 'Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Kering'],
    targetConcerns: [],
    suitableUndertones: ['Hangat (Warm)', 'Netral (Neutral)'],
    accentColor: '#DF95A8',
  },
  {
    id: 'mk-makeover-brow',
    name: 'Brow Styler Eye Definer',
    brand: 'Make Over',
    type: 'makeup',
    category: 'Pensil alis',
    price: 118000,
    description:
      'Pensil alis mekanik dengan ujung pipih presisi dan sikat spoolie untuk membentuk alis yang rapi dan natural.',
    keyIngredients: ['Natural Waxes', 'Vitamin E'],
    benefits: [
      'Memudahkan menggambar helai rambut alis agar tampak alami',
      'Dilengkapi spoolie untuk meratakan warna',
    ],
    usage:
      'Sisir alis ke atas dengan spoolie, isi bagian yang jarang dengan goresan ringan mengikuti arah tumbuh rambut alis.',
    suitableSkinTypes: ['Kulit Normal', 'Kulit Berminyak', 'Kulit Kombinasi', 'Kulit Kering', 'Kulit Sensitif'],
    targetConcerns: [],
    suitableUndertones: ['Hangat (Warm)', 'Netral (Neutral)', 'Sejuk (Cool)'],
    accentColor: '#D6C4BC',
  },
];

export const ALL_BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
