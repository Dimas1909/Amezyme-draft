/**
 * DATA RESMI PUBLIK WEBSITE AMEZYME DEWATA
 * ----------------------------------------
 * Versi publik siap tayang (tanpa mode edit pengunjung).
 */

export const DEFAULT_SITE_DATA = {
  theme: {
    preset: 'emerald-dewata',
    colorMode: 'dark', // 'dark' | 'light'
    glassIntensity: 0.85,
    depth3D: 1.0,
    smoothScroll: true,
  },

  brand: {
    name: 'Amezyme Dewata',
    shortName: 'Amezyme',
    subName: 'DEWATA',
    tagline: 'Dari Alam Untuk Alam',
    englishTagline: 'Your Eco-friendly Solution from Nature.',
    hashtag: '#DARI ALAM UNTUK ALAM',
    origin: 'Denpasar, Bali — Indonesia',
    logoTransparent: '/assets/logo-nav.png',
    logoTransparentLight: '/assets/logo-nav-light.png',
    logoFullTransparent: '/assets/logo-transparent.png',
    logoFullTransparentLight: '/assets/logo-transparent-light.png',
    logoDarkSquare: '/assets/logo-square-green.png',
  },

  hero: {
    headline: 'Satu Sabun Alami.',
    headlineAccent: 'Bereskan Seisi Rumah.',
    subheadline:
      'Kenalan dengan Sabun Ecoenzyme Serbaguna dari Amezyme Dewata. Dibuat dari bahan alami fermentasi buah & sayur pilihan—ampuh angkat minyak dan kotoran, lembut di tangan, cepat kesat, dan ramah lingkungan.',
    primaryCta: 'Lihat Ukuran & Harga',
    secondaryCta: 'Lihat Testimoni',
    floatingStats: [
      { value: 'Serbaguna', unit: 'Praktis', label: 'Baju · Piring · Kamar Mandi · Lantai' },
      { value: 'Lembut', unit: 'di Kulit', label: 'Nggak bikin tangan panas atau kering' },
      { value: '3', unit: 'Ukuran', label: '500 ml · 1000 ml · 5000 ml' },
    ],
  },

  storyStages: [
    {
      id: 'stage-1',
      step: '01',
      label: 'Bahan Alami Pilihan',
      title: 'Apa Itu Sabun Ecoenzyme?',
      description:
        'Singkatnya, ini adalah sabun pembersih harian yang dibuat dari fermentasi alami kulit buah dan sayuran segar pilihan di Bali. Daya bersihnya kuat mengangkat lemak dan noda tanpa harus mengandalkan bahan pemutih keras.',
      image: '/assets/sabun-bubbles.webp',
      metric: 'Bahan Alami',
      metricSub: 'Dari fermentasi kulit buah & sayur segar',
    },
    {
      id: 'stage-2',
      step: '02',
      label: 'Nyaman Dipakai Harian',
      title: 'Ampuh Angkat Minyak, Tetap Lembut di Tangan.',
      description:
        'Pernah merasa tangan kasar atau panas habis cuci piring dan nyuci baju? Sabun Amezyme punya busa lembut yang cepat meluruhkan lemak membandel, gampang dibilas sampai kesat, dan tetap nyaman di kulit.',
      image: '/assets/sabun-forest-moss.webp',
      metric: 'Ramah Kulit',
      metricSub: 'Aman dipakai rutin setiap hari',
    },
    {
      id: 'stage-3',
      step: '03',
      label: 'Hemat & Serbaguna',
      title: 'Tersedia dari Botol Harian hingga Jerigen 5 Liter.',
      description:
        'Nggak perlu lagi beli banyak botol sabun berbeda untuk tiap sudut rumah. Tersedia kemasan botol 500 ml, 1000 ml, hingga jerigen 5000 ml (5 Liter) untuk stok keluarga, warung makan, laundry, maupun villa.',
      image: '/assets/sabun-jerigen-5l-v2.webp',
      metric: 'Lebih Hemat',
      metricSub: '500 ml · 1000 ml · Kemasan 5 Liter',
    },
  ],

  // 6 Kartu Penuh (Grid 3 x 2 Simetris — Tanpa Ruang Kosong & Makin Meyakinkan)
  bentoHighlights: [
    {
      id: 'b1',
      eyebrow: 'Cepat Bersih & Hemat Air',
      title: 'Nggak Licin Lama, Sekali Bilas Langsung Kesat.',
      description:
        'Kandungan alami ecoenzyme membantu memecah minyak dengan cepat, jadi Anda nggak perlu boros air bersih saat membilas piring atau cucian.',
      stat: 'Cepat Kesat',
      statLabel: 'Hemat air & waktu mencuci setiap hari',
    },
    {
      id: 'b2',
      eyebrow: 'Nyaman di Tangan',
      title: 'Selamat Tinggal Tangan Panas & Kering.',
      description:
        'Cocok buat Anda yang sering mencuci setiap hari maupun pemilik kulit yang gampang kering kalau kena deterjen biasa.',
      stat: 'Lembut',
      statLabel: 'Tanpa bahan pemutih & kimia korosif',
    },
    {
      id: 'b3',
      eyebrow: 'Ikut Jaga Alam Bali',
      title: 'Air Bekas Cucian Lebih Ramah Lingkungan.',
      description:
        'Mudah terurai secara alami dan membantu mengurangi bau tak sedap pada pipa saluran pembuangan air di rumah.',
      stat: '100%',
      statLabel: 'Ramah lingkungan & saluran air',
    },
    {
      id: 'b4',
      eyebrow: 'Bebas Lengket di Kaki',
      title: 'Hasil Pel Lantai Kesat, Bersih, & Nyaman Diinjak.',
      description:
        'Berbeda dari pembersih lantai biasa yang kadang terasa lengket setelah kering, Sabun Amezyme bikin lantai kesat dan aman buat anak-anak.',
      stat: 'Anti Lengket',
      statLabel: 'Lantai segar & nyaman sepanjang hari',
    },
    {
      id: 'b5',
      eyebrow: 'Tuntas Hilangkan Bau Apek',
      title: 'Ampuh Angkat Bau Keringat, Sprei, & Noda Kerah.',
      description:
        'Efektif menetralkan bau tidak sedap pada pakaian, kaos kaki, lap dapur, maupun seprei tanpa meninggalkan residu parfum menyengat.',
      stat: 'Bebas Apek',
      statLabel: 'Bersih tuntas sampai ke serat kain',
    },
    {
      id: 'b6',
      eyebrow: 'Harga Terjangkau',
      title: 'Mulai Rp 30.000 Saja, Tersedia Sampai Kemasan 5 Liter.',
      description:
        'Mau coba botol 500 ml dulu bisa, lanjut 1000 ml lebih hemat, atau langsung stok jerigen 5000 ml (Rp 225.000) biar jauh lebih irit.',
      stat: '500 · 1000 · 5000',
      statLabel: 'Pilihan ukuran ml lengkap sesuai kebutuhan',
    },
  ],

  products: [
    {
      id: 'sabun-ecoenzyme',
      badge: 'Siap Pakai · Sabun Rumah Tangga Alami',
      name: 'Sabun Ecoenzyme Serbaguna',
      subtitle: 'Satu Sabun Praktis untuk Pakaian, Piring, Kamar Mandi, & Lantai',
      description:
        'Sabun cair serbaguna yang praktis langsung pakai untuk kebutuhan bersih-bersih setiap hari. Efektif mengangkat minyak membandel dan bau tak sedap, mudah dibilas tanpa licin berlebih, lembut di tangan, serta ikut menjaga kebersihan saluran air.',
      mainImage: '/assets/sabun-spotlight.webp',
      jerigenImage: '/assets/sabun-jerigen-5l-v2.webp',
      slideshowImages: [
        {
          src: '/assets/sabun-spotlight.webp',
          caption: 'Kemasan Botol Praktis · Siap Pakai Harian',
        },
        {
          src: '/assets/sabun-jerigen-5l-v2.webp',
          caption: 'Kemasan 5 Liter (5000 ml) · Stok Lebih Hemat',
        },
        {
          src: '/assets/sabun-forest-moss.webp',
          caption: 'Berbahan Dasar Fermentasi Alami · Ramah Lingkungan',
        },
        {
          src: '/assets/sabun-bubbles.webp',
          caption: 'Busa Lembut Alami · Cepat Kesat Saat Dibilas',
        },
      ],
      sizes: [
        {
          size: '500 ml',
          volumeMl: 500,
          label: 'Botol Praktis Harian',
          price: 'Rp 30.000',
          priceNum: 30000,
          showPrice: true,
          yieldInfo: 'Pas untuk dicoba di rumah atau ditaruh di wastafel cuci piring',
          scaleFactor: 0.95,
        },
        {
          size: '1000 ml',
          volumeMl: 1000,
          label: 'Ukuran Favorit · 1 Liter',
          price: 'Rp 50.000',
          priceNum: 50000,
          showPrice: true,
          popular: true,
          yieldInfo: 'Lebih hemat Rp 10.000! Cocok untuk pemakaian rutin satu rumah',
          scaleFactor: 1.0,
        },
        {
          size: '5000 ml',
          volumeMl: 5000,
          label: 'Kemasan 5 Liter · Super Hemat',
          price: 'Rp 225.000',
          priceNum: 225000,
          showPrice: true,
          yieldInfo: 'Stok super irit untuk keluarga besar, UMKM kuliner, laundry, & villa',
          scaleFactor: 1.04,
        },
      ],
      functionsTitle: 'Bisa Dipakai Untuk Apa Saja?',
      functionsExtraNote: '*Dan pembersihan lain yang membutuhkan sabun',
      functions: [
        {
          id: 's1',
          icon: 'shirt',
          title: 'Mencuci Pakaian',
          en: 'Baju, Sprei & Mesin Cuci',
          desc: 'Membersihkan keringat, noda kerah, dan bau apek pada kain hingga segar tanpa bikin serat pakaian kaku.',
        },
        {
          id: 's2',
          icon: 'utensils',
          title: 'Mencuci Piring',
          en: 'Piring, Gelas & Alat Masak',
          desc: 'Cepat meluruhkan minyak dan bau amis makanan, gampang dibilas sampai kesat, dan lembut di tangan.',
        },
        {
          id: 's3',
          icon: 'bath',
          title: 'Membersihkan Kamar Mandi',
          en: 'Keramik, Wastafel & Kloset',
          desc: 'Membantu mengangkat kerak sabun dan kotoran di kamar mandi tanpa bau uap kimia menyengat.',
        },
        {
          id: 's4',
          icon: 'home',
          title: 'Membersihkan Lantai',
          en: 'Pel Lantai Seluruh Ruangan',
          desc: 'Bikin lantai rumah bersih kesat, sama sekali nggak lengket di kaki, dan nyaman untuk keluarga.',
        },
      ],
    },
  ],

  comparison: {
    eyebrow: 'Kenapa Banyak yang Pindah ke Amezyme?',
    title: 'Sabun Biasa vs. Sabun Amezyme.',
    subtitle:
      'Perbandingan sederhana supaya Anda bisa melihat langsung bedanya untuk pemakaian sehari-hari di rumah.',
    rows: [
      {
        aspect: 'Bahan Dasar',
        conventional: 'Bahan kimia sintetis pekat dan pewangi buatan menyengat',
        amezyme: 'Berbahan dasar fermentasi alami kulit buah & sayur segar pilihan',
      },
      {
        aspect: 'Rasa di Kulit Tangan',
        conventional: 'Sering bikin telapak tangan terasa kering, kasar, atau panas',
        amezyme: 'Lembut dan adem di tangan walau dipakai mencuci berkali-kali',
      },
      {
        aspect: 'Saat Dibilas Air',
        conventional: 'Busa susah hilang, terasa licin terus, dan boros air',
        amezyme: 'Cepat kesat, bersih tuntas, dan lebih hemat air bilasan',
      },
      {
        aspect: 'Saluran Pembuangan',
        conventional: 'Meninggalkan sisa busa kimia yang mencemari selokan & sungai',
        amezyme: 'Ramah lingkungan dan bantu mengurangi bau di pipa pembuangan',
      },
      {
        aspect: 'Kepraktisan Belanja',
        conventional: 'Harus beli sabun piring, deterjen, pel lantai, & karbol terpisah',
        amezyme: 'Cukup 1 produk serbaguna untuk seluruh kebutuhan cuci di rumah',
      },
    ],
  },

  calculator: {
    eyebrow: 'Panduan Pakai untuk Pemula',
    title: 'Hitung Takaran Pakai Harian.',
    subtitle:
      'Bingung seberapa banyak sabun yang perlu dituang? Pilih kegiatan bersih-bersih di bawah ini untuk melihat takaran praktisnya.',
    presets: [
      {
        id: 'dishes',
        name: 'Cuci Piring Harian',
        mlPerUse: 10,
        unitLabel: '1–2 sendok teh (±10 ml)',
        waterGuide: 'Campurkan ke dalam mangkuk berisi ±200 ml air, remas spons hingga berbusa',
        note: 'Satu mangkuk larutan busa ini sudah cukup untuk mencuci banyak piring, gelas, dan alat masak.',
      },
      {
        id: 'floor',
        name: 'Mengepel Lantai',
        mlPerUse: 25,
        unitLabel: '3–4 tutup botol (±25 ml)',
        waterGuide: 'Tuangkan langsung ke dalam ember pel berisi 4–5 Liter air bersih',
        note: 'Langsung pel lantai seperti biasa tanpa perlu dibilas ulang. Lantai cepat kering, kesat, dan nggak lengket.',
      },
      {
        id: 'laundry',
        name: 'Mencuci Pakaian',
        mlPerUse: 40,
        unitLabel: '±40 ml per 1x mesin cuci',
        waterGuide: 'Untuk 1 tabung cucian harian (±5–7 kg pakaian) atau cuci kucek manual',
        note: 'Untuk noda membandel di kerah baju atau kaos kaki, oleskan sedikit sabun langsung ke noda sebelum dikucek.',
      },
      {
        id: 'bathroom',
        name: 'Sikat Kamar Mandi',
        mlPerUse: 30,
        unitLabel: '±30 ml pada wadah sikat',
        waterGuide: 'Tuangkan ke area keramik/wastafel basah, sikat merata lalu bilas air',
        note: 'Nyaman dipakai bersih-bersih kamar mandi tertutup karena tidak mengeluarkan uap kimia yang bikin batuk.',
      },
    ],
  },

  // 5 Foto Testimoni Asli Tanpa Caption Tambahan
  testimonials: [
    '/assets/testimoni-1.webp',
    '/assets/testimoni-2.webp',
    '/assets/testimoni-3.webp',
    '/assets/testimoni-4.webp',
    '/assets/testimoni-5.webp',
  ],

  faqs: [
    {
      q: 'Sebenarnya Sabun Ecoenzyme Amezyme itu sabun apa?',
      a: 'Sabun Ecoenzyme Serbaguna adalah sabun cair berbahan alami hasil fermentasi kulit buah dan sayur segar yang diformulasikan agar siap langsung dipakai untuk mencuci piring, mencuci pakaian, mengepel lantai, membersihkan kamar mandi, dan pembersihan lain yang membutuhkan sabun.',
    },
    {
      q: 'Apakah busanya tetap ada dan ampuh mengangkat minyak gorengan/santan?',
      a: 'Ya, tetap menghasilkan busa lembut yang efektif mengangkat lemak, minyak masakan, dan bau amis dengan cepat, namun jauh lebih mudah dibilas sampai kesat dibanding sabun kimia pekat.',
    },
    {
      q: 'Berapa harga masing-masing ukuran dan mana yang paling hemat?',
      a: 'Tersedia 3 pilihan ukuran: botol 500 ml seharga Rp 30.000, botol 1000 ml (1 Liter) seharga Rp 50.000, dan kemasan jerigen 5000 ml (5 Liter) seharga Rp 225.000 yang paling irit untuk stok rumah tangga, rumah makan, laundry, atau villa.',
    },
    {
      q: 'Apakah aman kalau sering mencuci tanpa sarung tangan?',
      a: 'Aman dan nyaman! Karena berbahan dasar fermentasi alami tanpa pemutih keras, sabun ini lembut di kulit dan tidak membuat tangan terasa panas maupun kering.',
    },
    {
      q: 'Bagaimana cara memesan dan pilihan pengambilannya?',
      a: 'Pilih ukuran yang diinginkan lalu klik Buat Pesanan. Anda bisa memilih opsi Pengantaran Gojek / Kurir Instan langsung ke alamat Anda, atau Ambil Sendiri di lokasi kami di Pemogan, Denpasar Selatan.',
    },
  ],

  deliveryOptions: {
    gojekServices: [
      'Gojek (GoSend Instant)',
      'Gojek (GoSend Same Day)',
      'GrabExpress Instant',
    ],
    pickupLocations: [
      'Workshop Utama — Jl. Mekar II Blk. E II Kav.D8/No.46, Pemogan, Denpasar Selatan',
      'Janji Temu Area Denpasar Selatan (Konfirmasi via WA)',
    ],
  },

  contact: {
    whatsappDisplay: '0817-9021-974',
    whatsappRaw: '628179021974',
    instagram: 'amezyme.dewata',
    instagramUrl: 'https://www.instagram.com/amezyme.dewata/',
    email: 'amazyme.dewata@gmail.com',
    address: 'Jl. Mekar II Blk. E II Kav.D8/No.46, Pemogan, Denpasar Selatan, Denpasar, Bali.',
    mapsQuery:
      'https://www.google.com/maps/search/?api=1&query=Jl.+Mekar+II+Pemogan+Denpasar+Selatan+Bali',
    businessHours: 'Senin – Sabtu · 08.00 – 18.00 WITA',
  },
};
