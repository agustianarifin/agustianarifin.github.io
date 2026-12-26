export const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'project', label: 'Project' },
  { id: 'product', label: 'Product' },
  { id: 'contact', label: 'Contact' },
];

export const CURATOR_PROFILE = {
  name: 'Agustian Arifin',
  role: 'Full-Stack Web Developer',
  tagline:
    'Membangun aplikasi web skala produksi, sistem informasi terintegrasi GIS, dan antarmuka modern berbasis Laravel, React, serta TypeScript.',
  sampleNotice: 'Riwayat Profesional',
  location: 'Yogyakarta, Indonesia',
  email: 'agstnarifin@gmail.com',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/agustianarifin',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://id.linkedin.com/in/agustian-arifin-04bb64327',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/agstnarifin/',
    },
    {
      id: 'behance',
      label: 'Behance',
      url: 'https://www.behance.net/agustianarifin1',
    },
  ],
};

export const ABOUT_EDUCATION = [
  {
    id: 'edu-uad',
    period: 'S1',
    institution: 'UNIVERSITAS AHMAD DAHLAN',
    program: 'Informatika · Rekayasa Perangkat Lunak & Pengembangan Web',
  },
  {
    id: 'edu-pub',
    period: '2024',
    institution: 'JURNAL DINAMISIA (VOL. 8 NO. 5)',
    program: 'Co-Author · Digitalisasi Sistem Akuntansi Koperasi Berbasis Web',
  },
];

// Private work experience safely preserved while hidden/locked publicly.
export const PRIVATE_ABOUT_EXPERIENCE = [
  {
    id: 'exp-razen',
    period: '11/2024',
    company: 'PT RAZEN TEKNOLOGI INDONESIA',
    role: 'Full-Stack Web Developer',
    bullets: [
      'Mengembangkan sistem informasi skala produksi menggunakan Laravel 13, Inertia.js v3, React 19, dan TypeScript.',
      'Membangun modul pemetaan Leaflet GIS, generator dokumen PDF/QR, serta arsitektur modular 21 package internal.',
    ],
  },
  {
    id: 'exp-koperasi',
    period: '07/2023',
    company: 'KOPERASI BANK DIFABEL YOGYAKARTA',
    role: 'Full-Stack Web Developer',
    bullets: [
      'Merancang sistem informasi akuntansi & simpan pinjam berbasis Laravel + RBAC pengganti pembukuan manual.',
      'Mengoptimalkan relasi Eloquent ORM untuk laporan arus kas dan jurnal transaksi koperasi.',
    ],
  },
  {
    id: 'exp-ifusion',
    period: '03/2024',
    company: 'CV. IFUSION TECH',
    role: 'Back-End Web Developer',
    bullets: [
      'Mengembangkan layanan RESTful API Laravel untuk integrasi aplikasi frontend dan pertukaran data terstruktur.',
      'Memangkas waktu respons endpoint API hingga 25% lewat optimasi indeks tabel dan eager loading.',
    ],
  },
];

// Active Experience list intentionally locked/empty while private projects remain hidden.
export const ABOUT_EXPERIENCE = [];

export const ABOUT_CORE_SKILLS = ['UI/UX', 'Design', 'Agentic Coding', 'Web Dev'];

export const ABOUT_DETAIL_SKILL_PILLS = [
  'UI/UX',
  'Design',
  'Agentic Coding',
  'Web Dev',
  'Full-Stack Web',
  'RESTful API',
  'GIS Mapping',
];

export const ABOUT_FEATURED_STACK = [
  { id: 'laravel', name: 'Laravel', icon: 'laravel', color: '#FF2D20' },
  { id: 'react', name: 'React', icon: 'react', color: '#087EA4' },
  { id: 'typescript', name: 'TypeScript', icon: 'typescript', color: '#3178C6' },
  { id: 'tailwindcss', name: 'Tailwind CSS', icon: 'tailwindcss', color: '#0284C7' },
  { id: 'postgresql', name: 'PostgreSQL', icon: 'postgresql', color: '#3358CC' },
  { id: 'antigravity', name: 'Antigravity', icon: 'antigravity', color: '#2563eb' },
  { id: 'gemini', name: 'Gemini', icon: 'gemini', color: '#6366f1' },
];

export const SKILL_CATEGORIES = [
  {
    category: 'Languages',
    items: [
      { id: 'php', name: 'PHP', detail: '8.2 / 8.3', icon: 'php', color: '#777BB4' },
      { id: 'typescript', name: 'TypeScript', detail: 'Typed JS', icon: 'typescript', color: '#3178C6' },
      { id: 'javascript', name: 'JavaScript', detail: 'ES6+', icon: 'javascript', color: '#D97706' },
      { id: 'sql', name: 'SQL', detail: 'Relational Queries', icon: 'sql', color: '#334155' },
      { id: 'html5', name: 'HTML5', detail: 'Semantic Markup', icon: 'html5', color: '#E34F26' },
      { id: 'css3', name: 'CSS3', detail: 'Responsive Styling', icon: 'css', color: '#663399' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { id: 'laravel', name: 'Laravel', detail: 'v11 - v13', icon: 'laravel', color: '#FF2D20' },
      { id: 'inertia', name: 'Inertia.js', detail: 'v1 - v3', icon: 'inertia', color: '#7E22CE' },
      { id: 'rest-api', name: 'RESTful API & Sanctum', detail: 'API & Auth', icon: 'rest-api', color: '#0f172a' },
      { id: 'reverb', name: 'Laravel Reverb', detail: 'WebSockets', icon: 'reverb', color: '#E03124' },
      { id: 'rbac', name: 'Modular Monolith & RBAC', detail: 'Packages & Access', icon: 'rbac', color: '#334155' },
    ],
  },
  {
    category: 'Frontend & UI',
    items: [
      { id: 'react', name: 'React', detail: 'v18 & v19', icon: 'react', color: '#087EA4' },
      { id: 'nextjs', name: 'Next.js', detail: 'App Router', icon: 'nextjs', color: '#0f172a' },
      { id: 'tailwindcss', name: 'Tailwind CSS', detail: 'v3 & v4', icon: 'tailwindcss', color: '#0284C7' },
      { id: 'shadcnui', name: 'shadcn/ui', detail: 'UI Primitives', icon: 'shadcnui', color: '#0f172a' },
      { id: 'radixui', name: 'Radix UI', detail: 'Accessible Primitives', icon: 'radixui', color: '#161618' },
      { id: 'leaflet', name: 'Leaflet GIS', detail: 'Geospatial Map', icon: 'leaflet', color: '#199900' },
      { id: 'threejs', name: 'Three.js', detail: 'WebGL 3D', icon: 'threejs', color: '#0f172a' },
    ],
  },
  {
    category: 'AI & Tools',
    items: [
      { id: 'antigravity', name: 'Antigravity', detail: 'Agentic IDE', icon: 'antigravity', color: '#2563eb' },
      { id: 'gemini', name: 'Gemini', detail: 'Multimodal AI', icon: 'gemini', color: '#6366f1' },
      { id: 'mysql', name: 'MySQL', detail: 'Relational DB', icon: 'mysql', color: '#4479A1' },
      { id: 'postgresql', name: 'PostgreSQL', detail: 'Relational DB', icon: 'postgresql', color: '#3358CC' },
      { id: 'redis', name: 'Redis', detail: 'Cache & Queue', icon: 'redis', color: '#DC2626' },
      { id: 'sqlite', name: 'SQLite', detail: 'Embedded DB', icon: 'sqlite', color: '#003B57' },
      { id: 'git', name: 'Git', detail: 'Version Control', icon: 'git', color: '#E03124' },
      { id: 'github', name: 'GitHub', detail: 'Collaboration & CI', icon: 'github', color: '#181717' },
      { id: 'vite', name: 'Vite', detail: 'Frontend Build', icon: 'vite', color: '#6D28D9' },
      { id: 'pest', name: 'Pest PHP & Larastan', detail: 'Testing & Analysis', icon: 'pest', color: '#7E22CE' },
    ],
  },
];

// Real private client & e-Gov projects safely hidden while under NDA/private access.
// Tree-shaken out of the public bundle unless explicitly re-exported into EXHIBITS.
export const PRIVATE_EXHIBITS = [
  {
    id: 'katalog-01',
    featured: true,
    title: 'SIT Dinas Sosial Kab. Madiun',
    editorialTag: 'GIS Kesejahteraan Sosial, Penyaluran Bansos & AI Chatbot',
    year: '2025',
    category: 'e-Government & GIS',
    statusBadge: 'Sistem Produksi e-Gov',
    image: '/exhibits/landing-01.webp',
    stageImage: '/exhibits/stage-01.webp',
    imageAlt:
      'Tampilan halaman utama SIT Dinas Sosial Kabupaten Madiun menampilkan layanan sosial, pelatihan, dan sertifikasi terpadu',
    previewSlides: [
      {
        id: 'landing',
        label: 'Landing Page DinsosSIT',
        src: '/exhibits/landing-01.webp',
        fit: 'cover',
      },
      {
        id: 'services',
        label: 'Ruang Lingkup Layanan Publik',
        src: '/exhibits/feature-01.webp',
        fit: 'cover',
      },
      {
        id: 'architecture',
        label: 'Diagram Arsitektur Sistem',
        src: '/exhibits/exhibit-01.svg',
        fit: 'contain',
      },
    ],
    summary:
      'Platform terpadu pengelolaan data PMKS dan DTKS berbasis peta geospasial (GIS), verifikasi bantuan sosial, asesmen lapangan, marketplace KUBE disabilitas, serta asisten AI Chatbot layanan publik.',
    curatorProblem:
      'Pendataan penyandang masalah kesejahteraan sosial (PMKS), verifikasi lapangan, dan pengajuan keberatan DTKS sebelumnya tersebar di banyak dokumen terpisah sehingga menyulitkan pemetaan prioritas bantuan per kecamatan.',
    curatorSolution:
      'Membangun aplikasi monolit modern menggunakan Laravel 13, Inertia.js v3, dan React 19 yang menyatukan peta sebaran GIS (Leaflet), alur persetujuan penyaluran bansos, notifikasi WhatsApp Gateway, serta basis pengetahuan AI Chatbot.',
    architectureNodes: [
      {
        layer: 'Antarmuka & Peta Spasial',
        tech: 'React 19 + TypeScript 5.7 + Inertia.js v3 + Leaflet GIS',
      },
      {
        layer: 'Lapisan Aplikasi & Keamanan',
        tech: 'Laravel 13 + Spatie Permission v7 + Fortify + Activitylog',
      },
      {
        layer: 'Komunikasi & Asisten Publik',
        tech: 'Laravel Reverb WebSockets + AI Chatbot Knowledge Engine + WA Gateway',
      },
      {
        layer: 'Dokumen & Penyimpanan',
        tech: 'MySQL + Spatie MediaLibrary + Browsershot PDF + S3 Storage',
      },
    ],
    codeSnippet: [
      'public function index(Request $request): Response',
      '{',
      '    Gate::authorize(\'gis.view_map\');',
      '    $filters = $request->only([\'district_code\', \'category_id\', \'heatmap_mode\']);',
      '    $mapData = $this->gisService->getMapData($filters, $request->user());',
      '    $districts = District::where(\'city_code\', \'3519\')->get([\'code\', \'name\']);',
      '',
      '    return Inertia::render(\'Management/DatabaseGis/GisMap\', [',
      '        \'mapData\' => $mapData,',
      '        \'filters\' => $filters,',
      '        \'districts\' => $districts,',
      '    ]);',
      '}',
    ],
    techStack: [
      'Laravel 13',
      'React 19',
      'TypeScript',
      'Inertia.js v3',
      'Leaflet GIS',
      'Laravel Reverb',
      'Tailwind CSS',
    ],
    liveUrl: null,
    liveNotice:
      'Deployment SIT Dinas Sosial Kabupaten Madiun berjalan pada jaringan internal/staging instansi pemerintah daerah.',
    repoUrl: 'https://github.com/agustianarifin',
    repoNotice:
      'Kode sumber berada pada repositori privat PT Razen Teknologi Indonesia sesuai perjanjian kerahasiaan proyek pemerintah.',
  },
  {
    id: 'katalog-02',
    featured: true,
    title: 'SIT Dinas Tenaga Kerja Kab. Madiun',
    editorialTag: 'Portal Karir, CV & Portfolio Builder, LMS & Sertifikasi QR',
    year: '2025',
    category: 'Platform Ketenagakerjaan',
    statusBadge: 'Sistem Produksi e-Gov',
    image: '/exhibits/landing-02.webp',
    stageImage: '/exhibits/stage-02.webp',
    imageAlt:
      'Tampilan halaman utama SIT Dinas Tenaga Kerja Kabupaten Madiun untuk pencarian kerja, rekrutmen, dan sertifikasi kompetensi',
    previewSlides: [
      {
        id: 'landing',
        label: 'Landing Page Disnaker SIT',
        src: '/exhibits/landing-02.webp',
        fit: 'cover',
      },
      {
        id: 'certificate',
        label: 'Verifikasi Keaslian Sertifikat',
        src: '/exhibits/feature-02.webp',
        fit: 'cover',
      },
      {
        id: 'architecture',
        label: 'Diagram Arsitektur Sistem',
        src: '/exhibits/exhibit-02.svg',
        fit: 'contain',
      },
    ],
    summary:
      'Ekosistem ketenagakerjaan daerah yang mengintegrasikan portal lowongan kerja, CV & Portfolio Builder interaktif, pelatihan e-learning (LMS), ujian kompetensi CBT, serta penerbitan sertifikat digital ber-QR Code.',
    curatorProblem:
      'Pencari kerja daerah membutuhkan wadah tunggal untuk mengikuti pelatihan vokasi, mengerjakan ujian sertifikasi, menyusun CV serta portofolio standar industri, dan melamar langsung ke perusahaan mitra dinas.',
    curatorSolution:
      'Merancang arsitektur terpisah antara modul Consumption (pencari kerja & perusahaan) dan Management (admin dinas) di atas Laravel 13 dan React 19, dilengkapi engine generator PDF CV otomatis serta verifikasi sertifikat QR.',
    architectureNodes: [
      {
        layer: 'Workspace Pencari Kerja',
        tech: 'React 19 + TypeScript + shadcn/ui + Drag-and-Drop Portfolio Block',
      },
      {
        layer: 'Generator Dokumen & Sertifikat',
        tech: 'CvPdfRenderer + Spatie Browsershot + QR Code Verification Center',
      },
      {
        layer: 'Mesin Pelatihan & Ujian CBT',
        tech: 'Modular Course, Chapter, Examroom & Auto-Grading Attempt',
      },
      {
        layer: 'Backend & Otorisasi',
        tech: 'Laravel 13 + Inertia.js v3 + Sanctum + Spatie Permission v7',
      },
    ],
    codeSnippet: [
      'public function __invoke(Cv $cv, CvPdfRenderer $pdf): StreamedResponse',
      '{',
      '    Gate::authorize(\'download\', $cv);',
      '',
      '    $content = $pdf->render($cv);',
      '    $filename = Str::slug($cv->title);',
      '',
      '    return response()->streamDownload(',
      '        fn () => print ($content),',
      '        ($filename !== \'\' ? $filename : \'cv\').\'.pdf\',',
      '        [\'Content-Type\' => \'application/pdf\'],',
      '    );',
      '}',
    ],
    techStack: [
      'Laravel 13',
      'React 19',
      'TypeScript',
      'Inertia.js v3',
      'shadcn/ui',
      'Browsershot PDF',
      'MySQL',
    ],
    liveUrl: null,
    liveNotice:
      'Deployment SIT Dinas Tenaga Kerja Kabupaten Madiun berjalan pada lingkungan internal/staging instansi pemerintah daerah.',
    repoUrl: 'https://github.com/agustianarifin',
    repoNotice:
      'Kode sumber berada pada repositori privat PT Razen Teknologi Indonesia sesuai perjanjian kerahasiaan proyek pemerintah.',
  },
  {
    id: 'katalog-03',
    featured: true,
    title: 'Platform Bimbel & Tryout CBT Ladida',
    editorialTag: 'Modular LMS, CBT Engine, Duitku Payment & Affiliate System',
    year: '2025',
    category: 'EduTech & FinTech',
    statusBadge: 'Arsitektur 21 Modul',
    image: '/exhibits/landing-03.webp',
    stageImage: '/exhibits/stage-03.webp',
    imageAlt:
      'Tampilan halaman utama Platform Bimbel dan Tryout CBT Ladida untuk program persiapan CPNS, PPPK, dan PPG',
    previewSlides: [
      {
        id: 'landing',
        label: 'Landing Page Bimbel Ladida',
        src: '/exhibits/landing-03.webp',
        fit: 'cover',
      },
      {
        id: 'faq',
        label: 'Pusat Bantuan & FAQ Ladida',
        src: '/exhibits/feature-03.webp',
        fit: 'cover',
      },
      {
        id: 'architecture',
        label: 'Diagram Arsitektur Modular',
        src: '/exhibits/exhibit-03.svg',
        fit: 'contain',
      },
    ],
    summary:
      'Platform bimbingan belajar dan tryout ujian CBT online dengan 21 package modular internal, sistem keranjang dan bundel kelas, komisi afiliasi otomatis, integrasi pembayaran Duitku, serta proteksi batas perangkat.',
    curatorProblem:
      'Platform bimbel membutuhkan pemisahan domain bisnis yang rapi antara transaksi, ujian CBT berbatas waktu, perhitungan komisi referral, pencairan dana (disbursement) ke rekening bank, dan pencegahan akun dipakai bersama.',
    curatorSolution:
      'Memecah logika bisnis ke dalam 21 Composer package modular (razen/*), mengintegrasikan API kliring BIFAST/RTOL Duitku bersignature SHA-256, serta menerapkan middleware Device Lockshield berbasis deteksi agen perangkat.',
    architectureNodes: [
      {
        layer: 'Arsitektur Domain',
        tech: 'Laravel 11 + 21 Custom Modular Composer Packages (razen/*)',
      },
      {
        layer: 'Kliring & Pembayaran',
        tech: 'Duitku Payment Callback + BIFAST Clearing Disbursement API',
      },
      {
        layer: 'Mesin CBT & Keamanan Akun',
        tech: 'Timed Quiz Attempt + Ranking Engine + Max Device Lockshield',
      },
      {
        layer: 'Antarmuka Pembelajaran',
        tech: 'Blade + Alpine.js 3 + Tailwind CSS + ApexCharts + Plyr Video',
      },
    ],
    codeSnippet: [
      '$timestamp = round(microtime(true) * 1000);',
      '$signature = hash(\'sha256\', implode(\'\', [',
      '    $this->email, $timestamp, $data[\'bank_code\'], $data[\'type\'],',
      '    $data[\'bank_account\'], $data[\'amount_transfer\'],',
      '    $data[\'purpose\'], $this->secretKey,',
      ']));',
      '$response = Http::post($this->url . \'/inquiryclearingsandbox\', [',
      '    \'userId\' => $this->userId, \'email\' => $this->email,',
      '    \'bankCode\' => $data[\'bank_code\'], \'bankAccount\' => $data[\'bank_account\'],',
      '    \'amountTransfer\' => $data[\'amount_transfer\'],',
      '    \'timestamp\' => $timestamp, \'signature\' => $signature,',
      ']);',
    ],
    techStack: [
      'Laravel 11',
      'Modular Packages',
      'Duitku API',
      'Alpine.js',
      'Tailwind CSS',
      'MySQL',
    ],
    liveUrl: null,
    liveNotice:
      'Platform Bimbel & Tryout CBT Ladida dioperasikan pada lingkungan produksi klien komersial.',
    repoUrl: 'https://github.com/agustianarifin',
    repoNotice:
      'Package modular razen/* dikelola pada repositori VCS internal PT Razen Teknologi Indonesia.',
  },
  {
    id: 'katalog-04',
    featured: true,
    title: 'SIT Dinas Perdagkopum Kab. Madiun',
    editorialTag: 'Pemetaan GIS Sebaran UMKM, Legalitas Usaha & Katalog Produk',
    year: '2025',
    category: 'e-Government & GIS',
    statusBadge: 'Sistem Produksi e-Gov',
    image: '/exhibits/landing-04.webp',
    stageImage: '/exhibits/stage-04.webp',
    imageAlt:
      'Tampilan halaman utama SIT Dinas Perdagkopum portal layanan digital UMKM, pelatihan, dan katalog produk',
    previewSlides: [
      {
        id: 'landing',
        label: 'Landing Page SIT Perdagkop',
        src: '/exhibits/landing-04.webp',
        fit: 'cover',
      },
      {
        id: 'gis',
        label: 'Peta Sebaran GIS UMKM',
        src: '/exhibits/feature-04.webp',
        fit: 'cover',
      },
      {
        id: 'architecture',
        label: 'Diagram Arsitektur Sistem',
        src: '/exhibits/exhibit-04.svg',
        fit: 'contain',
      },
    ],
    summary:
      'Platform pendataan dan pemberdayaan UMKM, koperasi, serta perdagangan daerah yang mencakup peta sebaran usaha berbasis GIS, verifikasi legalitas & SPJ bantuan, katalog etalase produk, serta analitik kunjungan.',
    curatorProblem:
      'Ribuan titik lokasi UMKM yang dimuat sekaligus pada peta publik berisiko membebani memori browser, sementara dinas memerlukan pelacakan omzet, dokumen legalitas, dan laporan SPJ bantuan secara terstruktur.',
    curatorSolution:
      'Menerapkan strategi on-demand spatial query dengan pembatasan payload marker Leaflet, dikombinasikan dengan manajemen profil usaha, analitik klik produk, serta modul pelatihan dan kemitraan UMKM.',
    architectureNodes: [
      {
        layer: 'Peta Sebaran & Etalase',
        tech: 'React 19 + TypeScript + Leaflet GIS + Product Click Analytics',
      },
      {
        layer: 'Optimasi Kueri Spasial',
        tech: 'Eloquent Scoped Eager Loading + Geo-Location Marker Limiter',
      },
      {
        layer: 'Manajemen Usaha & Bantuan',
        tech: 'Business Legality, Omzet Tracker, Proposal & SPJ Verification',
      },
      {
        layer: 'Integrasi Eksternal',
        tech: 'REST API Product Sync + WhatsApp Notification Log + Excel Import',
      },
    ],
    codeSnippet: [
      'if (! empty($search)) {',
      '    $query = Business::query()',
      '        ->select(\'id\', \'name\', \'category\', \'slug\')',
      '        ->whereHas(\'location\', fn ($q) => $q->whereNotNull(\'geo_location\'))',
      '        ->with([\'location:id,business_id,geo_location,address\'])',
      '        ->filter([\'search\' => $search]);',
      '',
      '    $total = $query->count();',
      '    $businesses = $query->limit(100)->get();',
      '}',
      'return Inertia::render(\'Guest/GisUmkm\', [',
      '    \'businesses\' => GisBusinessResource::collection($businesses),',
      ']);',
    ],
    techStack: [
      'Laravel 13',
      'React 19',
      'TypeScript',
      'Inertia.js v3',
      'Leaflet GIS',
      'PhpSpreadsheet',
      'MySQL',
    ],
    liveUrl: null,
    liveNotice:
      'Deployment SIT Dinas Perdagkopum Kabupaten Madiun berjalan pada lingkungan internal/staging instansi pemerintah daerah.',
    repoUrl: 'https://github.com/agustianarifin',
    repoNotice:
      'Kode sumber berada pada repositori privat PT Razen Teknologi Indonesia sesuai perjanjian kerahasiaan proyek pemerintah.',
  },
  {
    id: 'katalog-05',
    featured: false,
    title: 'SignSmart v2: Inventarisasi Emisi GRK',
    editorialTag: 'Multi-Sector Carbon Emission Telemetry & Real-Time Dashboard',
    year: '2024',
    category: 'Analitik Lingkungan',
    statusBadge: '11 OPD & 12 Korporasi',
    image: '/exhibits/stuart-scared.webp',
    imageAlt:
      'Preview aplikasi SignSmart v2 belum tersedia secara publik (ilustrasi placeholder Scared Stuart Little)',
    previewSlides: [
      {
        id: 'landing',
        label: 'Preview Sistem Belum Publik',
        src: '/exhibits/stuart-scared.webp',
        fit: 'cover',
      },
      {
        id: 'architecture',
        label: 'Diagram Arsitektur Emisi GRK',
        src: '/exhibits/exhibit-05.svg',
        fit: 'contain',
      },
    ],
    summary:
      'Sistem informasi inventarisasi dan perhitungan emisi Gas Rumah Kaca (GRK) lintas 5 sektor utama (Energi, IPPU, Pertanian, Kehutanan, Limbah) untuk Dinas Lingkungan Hidup, 11 OPD, dan 12 perusahaan di Madiun.',
    curatorProblem:
      'Pelaporan aktivitas emisi dari puluhan instansi pemerintah dan perusahaan industri memiliki satuan serta sub-sektor yang berbeda-beda, sehingga rawan salah input dan lambat direkapitulasi.',
    curatorSolution:
      'Membangun filter sub-sektor dan satuan dinamis berbasis profil organisasi (OPD vs Perusahaan), dilengkapi import aktivitas massal, pembaruan tabel real-time via WebSockets, dan visualisasi grafik emisi sektoral.',
    architectureNodes: [
      {
        layer: 'Otorisasi Sektoral',
        tech: 'Role-Based Sector & Explicit Sub-Sector Assignment (OPD & Perusahaan)',
      },
      {
        layer: 'Pembaruan Real-Time',
        tech: 'Laravel Echo + WebSockets Activity & Notification Listener',
      },
      {
        layer: 'Ingesti & Kalkulasi',
        tech: 'Batch Spreadsheet Activity Import + Dynamic Emission Unit Mapper',
      },
      {
        layer: 'Visualisasi Data',
        tech: 'Interactive Sectoral Emission Charts + Multi-Filter Dashboard',
      },
    ],
    codeSnippet: [
      'public function allowedSubSectors(User $user, Sector $sector): Collection',
      '{',
      '    if ($user->hasRole(\'company\')) {',
      '        return $user->organization->explicitSubSectors()',
      '            ->where(\'sector_id\', $sector->id)',
      '            ->with(\'measurementUnits\')',
      '            ->get();',
      '    }',
      '    return $sector->subSectors()->with(\'measurementUnits\')->get();',
      '}',
    ],
    techStack: [
      'Laravel',
      'MySQL',
      'Laravel Echo',
      'WebSockets',
      'Chart.js',
      'Tailwind CSS',
    ],
    liveUrl: null,
    liveNotice:
      'Sistem SignSmart digunakan secara internal oleh Dinas Lingkungan Hidup beserta 11 OPD dan 12 perusahaan mitra.',
    repoUrl: 'https://github.com/agustianarifin',
    repoNotice:
      'Kode sumber proyek SignSmart dikelola dalam repositori internal tim pengembang.',
  },
  {
    id: 'katalog-06',
    featured: false,
    title: 'Sistem Akuntansi Koperasi Bank Difabel',
    editorialTag: 'Web-Based Cooperative Accounting & Financial Digitalization',
    year: '2024',
    category: 'Sistem Keuangan & Jurnal',
    statusBadge: 'Publikasi Jurnal Ilmiah',
    image: '/exhibits/stuart-scared.webp',
    imageAlt:
      'Preview aplikasi Sistem Akuntansi Koperasi Bank Difabel belum tersedia secara publik (ilustrasi placeholder Scared Stuart Little)',
    previewSlides: [
      {
        id: 'landing',
        label: 'Preview Sistem Belum Publik',
        src: '/exhibits/stuart-scared.webp',
        fit: 'cover',
      },
      {
        id: 'architecture',
        label: 'Skema Akuntansi Koperasi',
        src: '/exhibits/exhibit-06.svg',
        fit: 'contain',
      },
    ],
    summary:
      'Sistem informasi akuntansi dan pengelolaan keuangan berbasis web untuk Koperasi Pemasaran Bangun Akses Kemandirian (Bank) Difabel Yogyakarta, terdokumentasi dalam publikasi jurnal ilmiah pengabdian masyarakat.',
    curatorProblem:
      'Pencatatan simpan pinjam, arus kas, dan pembukuan usaha anggota koperasi difabel sebelumnya dilakukan secara manual di buku fisik, sehingga rentan selisih perhitungan dan lambat saat menyusun laporan keuangan.',
    curatorSolution:
      'Merancang aplikasi akuntansi berbasis Laravel yang mengotomatisasi pencatatan transaksi ke dalam buku besar dan laporan keuangan, disertai pembagian hak akses pengurus serta optimasi kueri Eloquent.',
    architectureNodes: [
      {
        layer: 'Modul Pembukuan Inti',
        tech: 'Laravel Financial Ledger + Simpan Pinjam & Arus Kas Anggota',
      },
      {
        layer: 'Keamanan & Hak Akses',
        tech: 'Role-Based Access Control (Pengurus, Pengawas, Anggota)',
      },
      {
        layer: 'Optimasi Basis Data',
        tech: 'MySQL Relational Schema + Eloquent Eager Loading Optimization',
      },
      {
        layer: 'Validasi Akademik',
        tech: 'Jurnal Dinamisia Vol. 8 No. 5 (DOI: 10.31849/dinamisia.v8i5.21395)',
      },
    ],
    codeSnippet: [
      'public function recordJournalEntry(array $payload): JournalEntry',
      '{',
      '    return DB::transaction(function () use ($payload) {',
      '        $entry = JournalEntry::create([',
      '            \'transaction_date\' => $payload[\'date\'],',
      '            \'reference_code\'   => $payload[\'ref_code\'],',
      '            \'created_by\'       => auth()->id(),',
      '        ]);',
      '        $entry->ledgers()->createMany($payload[\'items\']);',
      '        return $entry->load(\'ledgers.account\');',
      '    });',
      '}',
    ],
    techStack: [
      'Laravel',
      'PHP',
      'MySQL',
      'Eloquent ORM',
      'Tailwind CSS',
      'RBAC',
    ],
    liveUrl: 'https://doi.org/10.31849/dinamisia.v8i5.21395',
    liveLabel: 'Baca Publikasi Jurnal (DOI)',
    repoUrl: 'https://github.com/agustianarifin',
    repoNotice:
      'Publikasi ilmiah dapat diakses melalui DOI Jurnal Dinamisia, sedangkan repositori aplikasi dikelola untuk operasional internal koperasi.',
  },
];

// Active public placeholder catalog shown while real client projects remain private/hidden.
export const EXHIBITS = [
  {
    id: 'empty-01',
    featured: true,
    isEmptyPlaceholder: true,
    title: 'Proyek Masih Privat',
    editorialTag: 'Repositori Internal & Akses Terbatas',
    year: 'Privat',
    category: 'Private Project',
    statusBadge: 'Akses Terbatas',
    image: '/exhibits/empty-stuart-banner.webp',
    imageAlt:
      'Placeholder proyek privat menggunakan ilustrasi Scared Stuart Little',
    previewSlides: [
      {
        id: 'banner',
        label: 'Preview Belum Tersedia',
        src: '/exhibits/empty-stuart-banner.webp',
        fit: 'cover',
      },
      {
        id: 'private',
        label: 'Status Proyek Privat',
        src: '/exhibits/empty-slide-private.svg',
        fit: 'cover',
      },
      {
        id: 'folder',
        label: 'Arsip Terkunci',
        src: '/exhibits/empty-slide-folder.webp',
        fit: 'cover',
      },
    ],
    summary:
      'Proyek pada slot ini masih dikunci di repositori internal dan belum bisa dibuka ke publik. Begitu izin publikasi turun, tampilan asli dan studi kasus lengkapnya akan menggantikan ruang ini.',
    techStack: ['Status: Privat', 'Repositori Terkunci', 'Belum Publik'],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'empty-02',
    featured: true,
    isEmptyPlaceholder: true,
    title: 'Ruang Pamer Kosong',
    editorialTag: 'Slot Katalog Belum Terisi',
    year: 'Kosong',
    category: 'Empty Slot',
    statusBadge: 'Belum Terisi',
    image: '/exhibits/empty-stuart-banner.webp',
    imageAlt:
      'Placeholder ruang pamer kosong menggunakan ilustrasi Scared Stuart Little',
    previewSlides: [
      {
        id: 'banner',
        label: 'Slot Kosong',
        src: '/exhibits/empty-stuart-banner.webp',
        fit: 'cover',
      },
      {
        id: 'blank',
        label: 'Kanvas Kosong',
        src: '/exhibits/empty-slide-blank.svg',
        fit: 'cover',
      },
      {
        id: 'folder',
        label: 'Arsip Terkunci',
        src: '/exhibits/empty-slide-folder.webp',
        fit: 'cover',
      },
    ],
    summary:
      'Belum ada studi kasus publik yang dipajang di ruang ini. Slot ini sengaja dibiarkan kosong sambil menunggu proyek open-source atau rilisan non-NDA berikutnya selesai dirapikan.',
    techStack: ['Status: Kosong', 'Tanpa Demo', 'Menunggu Rilis Publik'],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'empty-03',
    featured: true,
    isEmptyPlaceholder: true,
    title: 'Arsip Belum Dibuka',
    editorialTag: 'Disembunyikan Sementara',
    year: 'NDA',
    category: 'Hidden Archive',
    statusBadge: 'Disembunyikan',
    image: '/exhibits/empty-stuart-banner.webp',
    imageAlt:
      'Placeholder arsip tersembunyi menggunakan ilustrasi Scared Stuart Little',
    previewSlides: [
      {
        id: 'banner',
        label: 'Arsip Belum Dibuka',
        src: '/exhibits/empty-stuart-banner.webp',
        fit: 'cover',
      },
      {
        id: 'archived',
        label: 'Konten Disembunyikan',
        src: '/exhibits/empty-slide-archived.svg',
        fit: 'cover',
      },
      {
        id: 'folder',
        label: 'Arsip Terkunci',
        src: '/exhibits/empty-slide-folder.webp',
        fit: 'cover',
      },
    ],
    summary:
      'Seluruh tangkapan layar, detail arsitektur, dan kode sumber untuk proyek ini sedang disembunyikan sementara sesuai ketentuan kerahasiaan pengerjaan.',
    techStack: ['Status: Disembunyikan', 'Perjanjian Kerahasiaan', 'No Preview'],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'empty-04',
    featured: true,
    isEmptyPlaceholder: true,
    title: 'Akses Internal Saja',
    editorialTag: 'Lingkungan Staging Non-Publik',
    year: 'Privat',
    category: 'Private Project',
    statusBadge: 'Non-Publik',
    image: '/exhibits/empty-stuart-banner.webp',
    imageAlt:
      'Placeholder proyek internal menggunakan ilustrasi Scared Stuart Little',
    previewSlides: [
      {
        id: 'banner',
        label: 'Akses Internal',
        src: '/exhibits/empty-stuart-banner.webp',
        fit: 'cover',
      },
      {
        id: 'private',
        label: 'Status Proyek Privat',
        src: '/exhibits/empty-slide-private.svg',
        fit: 'cover',
      },
      {
        id: 'blank',
        label: 'Kanvas Kosong',
        src: '/exhibits/empty-slide-blank.svg',
        fit: 'cover',
      },
    ],
    summary:
      'Sistem pada slot ini hanya berjalan di lingkungan internal dan tidak memiliki tautan pratinjau publik. Untuk sementara tidak ada halaman aplikasi yang ditampilkan di sini.',
    techStack: ['Status: Internal', 'Tanpa Akses Publik', 'Slot Kosong'],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'empty-05',
    featured: false,
    isEmptyPlaceholder: true,
    title: 'Belum Ada Demo Publik',
    editorialTag: 'Placeholder Katalog Kosong',
    year: 'Kosong',
    category: 'Empty Slot',
    statusBadge: 'Menunggu Rilis',
    image: '/exhibits/empty-stuart-banner.webp',
    imageAlt:
      'Placeholder proyek tanpa demo publik menggunakan ilustrasi Scared Stuart Little',
    previewSlides: [
      {
        id: 'banner',
        label: 'Belum Ada Demo',
        src: '/exhibits/empty-stuart-banner.webp',
        fit: 'cover',
      },
      {
        id: 'blank',
        label: 'Kanvas Kosong',
        src: '/exhibits/empty-slide-blank.svg',
        fit: 'cover',
      },
      {
        id: 'archived',
        label: 'Konten Disembunyikan',
        src: '/exhibits/empty-slide-archived.svg',
        fit: 'cover',
      },
    ],
    summary:
      'Belum ada proyek publik yang dipasangkan di posisi ini. Tidak ada tangkapan layar maupun tautan demo yang aktif sampai proyek baru siap dipamerkan secara terbuka.',
    techStack: ['Status: Kosong', 'Belum Dirilis', 'Placeholder'],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'empty-06',
    featured: false,
    isEmptyPlaceholder: true,
    title: 'Slot Cadangan Katalog',
    editorialTag: 'Kosong & Siap Diisi Karya Baru',
    year: 'Kosong',
    category: 'Empty Slot',
    statusBadge: 'Siap Diisi',
    image: '/exhibits/empty-stuart-banner.webp',
    imageAlt:
      'Placeholder slot cadangan katalog menggunakan ilustrasi Scared Stuart Little',
    previewSlides: [
      {
        id: 'banner',
        label: 'Slot Cadangan',
        src: '/exhibits/empty-stuart-banner.webp',
        fit: 'cover',
      },
      {
        id: 'folder',
        label: 'Arsip Terkunci',
        src: '/exhibits/empty-slide-folder.webp',
        fit: 'cover',
      },
      {
        id: 'blank',
        label: 'Kanvas Kosong',
        src: '/exhibits/empty-slide-blank.svg',
        fit: 'cover',
      },
    ],
    summary:
      'Ruang katalog ini masih benar-benar kosong dan disiapkan untuk karya publik berikutnya. Kalau butuh informasi portofolio privat lebih lanjut, silakan hubungi langsung lewat bagian Contact.',
    techStack: ['Status: Kosong', 'Terbuka untuk Proyek Baru'],
    liveUrl: null,
    repoUrl: null,
  },
];

export const PRODUCT_STORE_LINKS = {
  studioName: 'Nifirart Design Studio',
  behance: 'https://www.behance.net/agustianarifin1',
  gumroad: 'https://agstnarifin.gumroad.com',
  lynk: 'https://lynk.id/agstnarifin',
  licenseNote:
    'Lisensi Komersial Nifirart: bebas digunakan untuk proyek klien, UI/UX, presentasi, dan materi pemasaran tanpa atribusi tambahan.',
};

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'backgrounds', label: '4K Backgrounds' },
  { id: 'mockups', label: '4K Mockups' },
  { id: 'elements', label: '3D Elements' },
  { id: 'textures', label: '4K Textures' },
  { id: 'icons', label: '3D Icons' },
  { id: 'banners', label: 'Banners' },
];

export const PRODUCT_PARALLAX_PROPS = [
  { id: 'px-01', src: '/images/product-parallax/p01_01_wireless_gamepad.webp', leftPct: 3.2, topPct: 16, size: 96, rot: -12 },
  { id: 'px-02', src: '/images/product-parallax/p11_11_flaky_butter_croissant.webp', leftPct: 7.4, topPct: 78, size: 88, rot: 11 },
  { id: 'px-03', src: '/images/product-parallax/p20_13_holo_crystal_sphere.webp', leftPct: 11.6, topPct: 44, size: 92, rot: -8 },
  { id: 'px-04', src: '/images/product-parallax/p06_23_rocket_launch.webp', leftPct: 15.8, topPct: 18, size: 86, rot: 14 },
  { id: 'px-05', src: '/images/product-parallax/p16_09_number_8_chrome_iridesc.webp', leftPct: 20.1, topPct: 74, size: 82, rot: -10 },
  { id: 'px-06', src: '/images/product-parallax/p02_11_esports_trophy.webp', leftPct: 24.3, topPct: 30, size: 94, rot: 8 },
  { id: 'px-07', src: '/images/product-parallax/p12_03_iced_matcha_cream.webp', leftPct: 28.5, topPct: 82, size: 90, rot: -13 },
  { id: 'px-08', src: '/images/product-parallax/p21_02_chrome_twisted_ring.webp', leftPct: 32.7, topPct: 15, size: 88, rot: 15 },
  { id: 'px-09', src: '/images/product-parallax/p07_10_cloud_sync.webp', leftPct: 36.9, topPct: 52, size: 92, rot: -7 },
  { id: 'px-10', src: '/images/product-parallax/p17_13_symbol_hashtag_cobalt.webp', leftPct: 41.2, topPct: 20, size: 80, rot: 12 },
  { id: 'px-11', src: '/images/product-parallax/p03_42_boost_rocket.webp', leftPct: 45.4, topPct: 78, size: 94, rot: -14 },
  { id: 'px-12', src: '/images/product-parallax/p13_02_hot_cappuccino_tulip.webp', leftPct: 49.6, topPct: 38, size: 86, rot: 9 },
  { id: 'px-13', src: '/images/product-parallax/p22_17_holo_floating_rings.webp', leftPct: 53.8, topPct: 16, size: 98, rot: -11 },
  { id: 'px-14', src: '/images/product-parallax/p08_17_bell_notification.webp', leftPct: 58.1, topPct: 76, size: 84, rot: 13 },
  { id: 'px-15', src: '/images/product-parallax/p18_12_symbol_plus_emerald.webp', leftPct: 62.3, topPct: 46, size: 78, rot: -9 },
  { id: 'px-16', src: '/images/product-parallax/p04_41_energy_potion.webp', leftPct: 66.5, topPct: 18, size: 92, rot: 10 },
  { id: 'px-17', src: '/images/product-parallax/p14_07_brown_sugar_boba.webp', leftPct: 70.7, topPct: 80, size: 90, rot: -12 },
  { id: 'px-18', src: '/images/product-parallax/p23_44_accent_orbit_planet.webp', leftPct: 74.9, topPct: 32, size: 94, rot: 14 },
  { id: 'px-19', src: '/images/product-parallax/p09_42_shield_check.webp', leftPct: 79.2, topPct: 72, size: 84, rot: -8 },
  { id: 'px-20', src: '/images/product-parallax/p19_11_symbol_percent_coral.webp', leftPct: 83.4, topPct: 17, size: 82, rot: 11 },
  { id: 'px-21', src: '/images/product-parallax/p05_45_health_heart_gem.webp', leftPct: 87.6, topPct: 50, size: 90, rot: -13 },
  { id: 'px-22', src: '/images/product-parallax/p15_01_iced_caramel_macchiato.webp', leftPct: 91.8, topPct: 82, size: 88, rot: 9 },
  { id: 'px-23', src: '/images/product-parallax/p24_43_accent_glass_droplet.webp', leftPct: 95.5, topPct: 24, size: 84, rot: -10 },
  { id: 'px-24', src: '/images/product-parallax/p10_01_spark_ai.webp', leftPct: 98.4, topPct: 64, size: 86, rot: 12 },
];

function buildProductMedia(id) {
  return {
    showcaseImage: `/images/products/${id}-thumb.webp`,
    bannerImage: `/images/products/${id}-banner.webp`,
    previewSlides: [
      {
        id: 'banner',
        label: 'Showcase',
        src: `/images/products/${id}-banner.webp`,
      },
      {
        id: 'grid',
        label: '50 Assets',
        src: `/images/products/${id}-grid.webp`,
      },
      {
        id: 'spread',
        label: 'Detail Spread',
        src: `/images/products/${id}-spread.webp`,
      },
      {
        id: 'categories',
        label: 'Categories',
        src: `/images/products/${id}-categories.webp`,
      },
    ],
  };
}

export const BEHANCE_PRODUCTS = [
  {
    id: 'prod-01',
    title: 'Gaming, Esports & Web3 - 50 3D UI Icons (Vol. 14)',
    volume: 'Vol. 14',
    categoryId: 'icons',
    category: '3D UI Icons',
    assetCount: '50 Assets',
    format: 'PNG Transparan 3D',
    resolution: 'High-Res Render',
    summary:
      'Koleksi 50 ikon antarmuka 3D bertema gaming, esports, dan ekosistem Web3 untuk landing page, dasbor komunitas, dan aplikasi interaktif.',
    fullDescription:
      'Koleksi 50 ikon 3D bergaya matte carbon slate dengan aksen kaca neon magenta dan lime yang dirancang khusus untuk portal turnamen esports, overlay streamer, dasbor komunitas gaming, serta antarmuka Web3. Seluruh aset dirender dari sudut 3/4 isometrik seragam dengan latar belakang transparan murni (PNG 2048px, PNG 1024px, dan WebP 512px) sehingga langsung siap pakai di Figma, Framer, React, Webflow, maupun Canva tanpa perlu masking ulang.',
    behanceUrl:
      'https://www.behance.net/gallery/260286085/Gaming-Esports-Web3-50-3D-UI-Icons-(Vol-14)',
    ...buildProductMedia('prod-01'),
    palette: ['#4f46e5', '#06b6d4'],
  },
  {
    id: 'prod-02',
    title: 'Green Energy & ESG - 50 3D UI Icons (Vol. 13)',
    volume: 'Vol. 13',
    categoryId: 'icons',
    category: '3D UI Icons',
    assetCount: '50 Assets',
    format: 'PNG Transparan 3D',
    resolution: 'High-Res Render',
    summary:
      'Set 50 ikon 3D bertema energi terbarukan, keberlanjutan lingkungan, dan laporan ESG untuk pitch deck dan antarmuka produk iklim.',
    fullDescription:
      'Paket 50 ikon 3D bertema energi bersih, panel surya, turbin angin, kendaraan listrik, daur ulang, dan metrik keberlanjutan ESG. Setiap ikon memiliki pencahayaan studio lembut dengan latar transparan penuh (PNG 2048px, 1024px, dan WebP 512px) yang rapi di tema terang maupun gelap untuk pitch deck, website iklim, laporan korporat, dan produk SaaS.',
    behanceUrl:
      'https://www.behance.net/gallery/260245595/Green-Energy-ESG-50-3D-UI-Icons-(Vol-13)',
    ...buildProductMedia('prod-02'),
    palette: ['#059669', '#0ea5e9'],
  },
  {
    id: 'prod-03',
    title: 'Food, Cafe & Culinary - 50 3D UI Icons (Vol. 12)',
    volume: 'Vol. 12',
    categoryId: 'icons',
    category: '3D UI Icons',
    assetCount: '50 Assets',
    format: 'PNG Transparan 3D',
    resolution: 'High-Res Render',
    summary:
      'Paket 50 ikon 3D kuliner, kopi, dan kafe untuk aplikasi pemesanan makanan, menu digital, serta kampanye F&B.',
    fullDescription:
      'Koleksi 50 ikon 3D bertema kafe, kopi, roti artisan, hidangan populer, hingga perlengkapan pesan-antar makanan dengan detail material hangat yang menggugah selera. Disertai file transparan siap tempel (PNG 2048px, 1024px, dan WebP 512px) untuk aplikasi food delivery, menu digital, landing page restoran, serta konten promosi F&B.',
    behanceUrl:
      'https://www.behance.net/gallery/260236987/Food-Cafe-Culinary-50-3D-UI-Icons-(Vol-12)',
    ...buildProductMedia('prod-03'),
    palette: ['#d97706', '#f43f5e'],
  },
  {
    id: 'prod-04',
    title: 'Corporate Clean Blue - 50 4K Backgrounds (Vol. 08)',
    volume: 'Vol. 08',
    categoryId: 'backgrounds',
    category: '4K Backgrounds',
    assetCount: '50 Assets',
    format: '4K Ultra HD JPG',
    resolution: '3840 × 2160 px',
    summary:
      '50 latar belakang korporat bernuansa biru bersih untuk website SaaS, presentasi bisnis, laporan tahunan, dan header produk teknologi.',
    fullDescription:
      'Set 50 latar belakang 4K UHD (3840 x 2160 px) dengan komposisi biru korporat yang bersih, gradasi arsitektural, dan permainan cahaya kaca halus. Dirancang khusus agar ruang teks tetap lapang dan mudah dibaca untuk hero section SaaS, dek presentasi eksekutif, laporan tahunan, serta materi kampanye B2B.',
    behanceUrl:
      'https://www.behance.net/gallery/260285679/Corporate-Clean-Blue-50-4K-Backgrounds-(Vol-08)',
    ...buildProductMedia('prod-04'),
    palette: ['#2563eb', '#38bdf8'],
  },
  {
    id: 'prod-05',
    title: 'Islamic Geometric Luxury - 50 Backgrounds (Vol. 07)',
    volume: 'Vol. 07',
    categoryId: 'backgrounds',
    category: '4K Backgrounds',
    assetCount: '50 Assets',
    format: '4K Ultra HD JPG',
    resolution: '3840 × 2160 px',
    summary:
      'Koleksi 50 latar belakang pola geometris Islami bernuansa elegan untuk undangan digital, kampanye musiman, dan desain cetak.',
    fullDescription:
      'Koleksi 50 latar belakang 4K UHD (3840 x 2160 px) yang memadukan ornamen geometris Islami, aksen emas hangat, zamrud, dan marmer putih bersih. Cocok untuk undangan digital, ucapan hari raya, kampanye Ramadan dan Idul Fitri, poster acara, hingga latar video presentasi dengan kualitas cetak 300 DPI.',
    behanceUrl:
      'https://www.behance.net/gallery/260245287/Islamic-Geometric-Luxury-50-Backgrounds-(Vol-07)',
    ...buildProductMedia('prod-05'),
    palette: ['#047857', '#d97706'],
  },
  {
    id: 'prod-06',
    title: 'Vibrant Holo & Synthwave - 50 Backgrounds (Vol. 06)',
    volume: 'Vol. 06',
    categoryId: 'backgrounds',
    category: '4K Backgrounds',
    assetCount: '50 Assets',
    format: '4K Ultra HD JPG',
    resolution: '3840 × 2160 px',
    summary:
      '50 latar belakang holografis, kaca kaustik, dan synthwave beresolusi 4K yang siap pakai untuk hero section, poster, dan cover media.',
    fullDescription:
      'Paket 50 latar belakang 4K UHD (3840 x 2160 px) yang mencakup spektrum liquid holographic chrome, kaca kaustik prismatik, horizon synthwave retro-futuristik, hingga streak cahaya kinetik. Format widescreen 16:9 bebas watermark, siap langsung dipakai di Figma, Framer, After Effects, Photoshop, maupun latar hero website modern.',
    behanceUrl:
      'https://www.behance.net/gallery/260245229/Vibrant-Holo-Synthwave-50-Backgrounds-(Vol-06)',
    ...buildProductMedia('prod-06'),
    palette: ['#7c3aed', '#06b6d4'],
  },
  {
    id: 'prod-07',
    title: 'Sunlit Botanical & Bokeh - 50 Backgrounds (Vol. 05)',
    volume: 'Vol. 05',
    categoryId: 'backgrounds',
    category: '4K Backgrounds',
    assetCount: '50 Assets',
    format: '4K Ultra HD JPG',
    resolution: '3840 × 2160 px',
    summary:
      '50 latar belakang cahaya matahari lembut, bayangan daun botani, dan efek bokeh hangat untuk brand lifestyle dan editorial.',
    fullDescription:
      '50 latar belakang 4K UHD (3840 x 2160 px) bernuansa natural dengan bias sinar matahari sore, siluet bayangan dedaunan botani, dan bokeh organik lembut. Sangat cocok untuk brand skincare, editorial lifestyle, lookbook produk natural, serta tampilan header yang menenangkan.',
    behanceUrl:
      'https://www.behance.net/gallery/260236693/Sunlit-Botanical-Bokeh-50-Backgrounds-(Vol-05)',
    ...buildProductMedia('prod-07'),
    palette: ['#16a34a', '#ca8a04'],
  },
  {
    id: 'prod-08',
    title: 'Paper, Shadow & Linen - 50 4K Backgrounds (Vol. 04)',
    volume: 'Vol. 04',
    categoryId: 'backgrounds',
    category: '4K Backgrounds',
    assetCount: '50 Assets',
    format: '4K Ultra HD JPG',
    resolution: '3840 × 2160 px',
    summary:
      '50 latar belakang tekstur kertas, linen alami, dan bayangan minimalis beresolusi 4K untuk portofolio editorial dan katalog produk.',
    fullDescription:
      'Koleksi 50 latar belakang 4K UHD (3840 x 2160 px) berkarakter taktil dari serat kertas halus, kain linen netral, dan jatuhan bayangan jendela yang tenang. Dirancang untuk portofolio desainer, katalog brand minimalis, presentasi arsitektur, serta tipografi editorial.',
    behanceUrl:
      'https://www.behance.net/gallery/260236651/Paper-Shadow-Linen-50-4K-Backgrounds-(Vol-04)',
    ...buildProductMedia('prod-08'),
    palette: ['#64748b', '#94a3b8'],
  },
  {
    id: 'prod-09',
    title: 'Frosted & Fluted Glass - 50 4K Textures (Vol. 05)',
    volume: 'Vol. 05',
    categoryId: 'textures',
    category: '4K Textures',
    assetCount: '50 Assets',
    format: '4K Seamless / Overlay',
    resolution: '3840 × 2160 px',
    summary:
      '50 tekstur kaca buram (frosted) dan fluted glass 4K untuk overlay UI, kartu produk glassmorphism, serta komposisi grafis modern.',
    fullDescription:
      'Set 50 tekstur kaca frosted, fluted glass beralur vertikal, dan kaca dichroic beresolusi 4K UHD (3840 x 2160 px). Ideal dipakai sebagai layer overlay blend mode, latar kartu UI modern, poster pameran, maupun aksen kedalaman visual pada desain web dan presentasi.',
    behanceUrl:
      'https://www.behance.net/gallery/260285825/Frosted-Fluted-Glass-50-4K-Textures-(Vol-05)',
    ...buildProductMedia('prod-09'),
    palette: ['#0284c7', '#818cf8'],
  },
  {
    id: 'prod-10',
    title: 'Silk, Linen & Velvet - 50 4K Textures (Vol. 04)',
    volume: 'Vol. 04',
    categoryId: 'textures',
    category: '4K Textures',
    assetCount: '50 Assets',
    format: '4K High-Detail JPG',
    resolution: '3840 × 2160 px',
    summary:
      '50 tekstur kain sutra, linen, dan beludru beresolusi 4K dengan detail lipatan lembut untuk proyek fashion, kecantikan, dan branding.',
    fullDescription:
      '50 tekstur kain mewah beresolusi 4K UHD (3840 x 2160 px) menampilkan jatuhan lipatan sutra berkilau, tenunan linen organik, dan beludru pekat dengan pencahayaan studio lembut. Siap memperkaya visual kampanye fashion, kemasan kosmetik, undangan eksklusif, dan moodboard branding.',
    behanceUrl:
      'https://www.behance.net/gallery/260285761/Silk-Linen-Velvet-50-4K-Textures-(Vol-04)',
    ...buildProductMedia('prod-10'),
    palette: ['#9333ea', '#ec4899'],
  },
  {
    id: 'prod-11',
    title: 'Brushed Metal & Chrome - 50 4K Textures (Vol. 03)',
    volume: 'Vol. 03',
    categoryId: 'textures',
    category: '4K Textures',
    assetCount: '50 Assets',
    format: '4K High-Detail JPG',
    resolution: '3840 × 2160 px',
    summary:
      '50 permukaan logam brushed aluminium dan krom reflektif 4K untuk desain industrial, otomotif, dan presentasi perangkat keras.',
    fullDescription:
      'Koleksi 50 tekstur logam 4K UHD (3840 x 2160 px) meliputi brushed aluminum, titanium matte, foil metalik, dan permukaan krom cair reflektif. Tajam hingga zoom 100% untuk keperluan desain industrial, peluncuran perangkat keras, kemasan teknologi, serta elemen grafis bernuansa presisi.',
    behanceUrl:
      'https://www.behance.net/gallery/260245393/Brushed-Metal-Chrome-50-4K-Textures-(Vol-03)',
    ...buildProductMedia('prod-11'),
    palette: ['#475569', '#0ea5e9'],
  },
  {
    id: 'prod-12',
    title: 'Marble, Terrazzo & Travertine - 50 Textures (Vol. 02)',
    volume: 'Vol. 02',
    categoryId: 'textures',
    category: '4K Textures',
    assetCount: '50 Assets',
    format: '4K High-Detail JPG',
    resolution: '3840 × 2160 px',
    summary:
      '50 tekstur batu marmer, terrazzo, dan travertine alami untuk presentasi interior, kemasan produk premium, dan editorial arsitektur.',
    fullDescription:
      'Set 50 tekstur batu alam 4K UHD (3840 x 2160 px) mencakup urat marmer Carrara, travertine hangat, granit, dan pola terrazzo kontemporer. Memberi sentuhan material arsitektural yang realistis untuk presentasi interior, kemasan produk gaya hidup, hingga latar katalog e-commerce.',
    behanceUrl:
      'https://www.behance.net/gallery/260236805/Marble-Terrazzo-Travertine-50-Textures-(Vol-02)',
    ...buildProductMedia('prod-12'),
    palette: ['#78716c', '#0284c7'],
  },
  {
    id: 'prod-13',
    title: 'Futuristic Chrome & Neon - 50 4K Stages (Vol. 07)',
    volume: 'Vol. 07',
    categoryId: 'mockups',
    category: '4K Mockup Stages',
    assetCount: '50 Assets',
    format: '4K Stage Render',
    resolution: '3840 × 2160 px',
    summary:
      '50 panggung mockup produk bergaya krom futuristik dan aksen neon untuk menampilkan gadget, skincare modern, atau aset digital.',
    fullDescription:
      '50 panggung podium mockup 4K UHD (3840 x 2160 px) dengan material liquid chrome, lengkungan titanium, dan rim cahaya cyan-ultraviolet. Cukup tempatkan foto produk Anda di atas podium untuk menghasilkan visual peluncuran gadget, parfum modern, perangkat audio, atau showcase produk digital sekelas studio.',
    behanceUrl:
      'https://www.behance.net/gallery/260285563/Futuristic-Chrome-Neon-50-4K-Stages-(Vol-07)',
    ...buildProductMedia('prod-13'),
    palette: ['#6366f1', '#06b6d4'],
  },
  {
    id: 'prod-14',
    title: 'Coastal Sand & Stone - 50 4K Mockup Stages (Vol. 06)',
    volume: 'Vol. 06',
    categoryId: 'mockups',
    category: '4K Mockup Stages',
    assetCount: '50 Assets',
    format: '4K Stage Render',
    resolution: '3840 × 2160 px',
    summary:
      '50 panggung mockup bernuansa pasir pantai, batu travertine, dan pencahayaan alami untuk katalog produk kecantikan dan gaya hidup.',
    fullDescription:
      'Koleksi 50 panggung mockup 4K UHD (3840 x 2160 px) berlatar pasir pantai lembut, batu karang halus, dan sinar matahari pesisir yang bersih. Sangat ideal untuk menonjolkan botol skincare, sunscreen, parfum musiman, serta produk gaya hidup di media sosial dan toko online.',
    behanceUrl:
      'https://www.behance.net/gallery/260245169/Coastal-Sand-Stone-50-4K-Mockup-Stages-(Vol-06)',
    ...buildProductMedia('prod-14'),
    palette: ['#0284c7', '#d97706'],
  },
  {
    id: 'prod-15',
    title: 'Botanical Wood Daylight - 50 4K Mockups (Vol. 05)',
    volume: 'Vol. 05',
    categoryId: 'mockups',
    category: '4K Mockup Stages',
    assetCount: '50 Assets',
    format: '4K Stage Render',
    resolution: '3840 × 2160 px',
    summary:
      '50 panggung kayu hangat dengan pencahayaan siang hari dan elemen daun alami untuk showcase kemasan organik dan kriya.',
    fullDescription:
      'Set 50 panggung mockup 4K UHD (3840 x 2160 px) memadukan blok kayu natural, bayangan cahaya jendela siang hari, dan aksen dedaunan segar. Cocok untuk menampilkan kemasan kopi, kosmetik organik, aromaterapi, maupun produk kriya yang mengedepankan kesan hangat dan autentik.',
    behanceUrl:
      'https://www.behance.net/gallery/260245125/Botanical-Wood-Daylight-50-4K-Mockups-(Vol-05)',
    ...buildProductMedia('prod-15'),
    palette: ['#15803d', '#b45309'],
  },
  {
    id: 'prod-16',
    title: 'Pastel Minimalist Arches - 50 4K Mockups (Vol. 04)',
    volume: 'Vol. 04',
    categoryId: 'mockups',
    category: '4K Mockup Stages',
    assetCount: '50 Assets',
    format: '4K Stage Render',
    resolution: '3840 × 2160 px',
    summary:
      '50 panggung podium minimalis dengan lengkungan arsitektural warna pastel lembut untuk etalase e-commerce dan konten media sosial.',
    fullDescription:
      '50 panggung podium mockup 4K UHD (3840 x 2160 px) dengan geometri lengkungan minimalis berpalet pastel lembut dan pencahayaan difus yang rapi. Memudahkan pembuatan katalog e-commerce, banner promosi produk kecantikan, dan feed Instagram yang seragam.',
    behanceUrl:
      'https://www.behance.net/gallery/260236589/Pastel-Minimalist-Arches-50-4K-Mockups-(Vol-04)',
    ...buildProductMedia('prod-16'),
    palette: ['#8b5cf6', '#ec4899'],
  },
  {
    id: 'prod-17',
    title: 'Dark Obsidian & Gold - 50 4K Mockup Stages (Vol. 03)',
    volume: 'Vol. 03',
    categoryId: 'mockups',
    category: '4K Mockup Stages',
    assetCount: '50 Assets',
    format: '4K Stage Render',
    resolution: '3840 × 2160 px',
    summary:
      '50 panggung obsidian gelap dengan aksen emas metalik untuk presentasi parfum, jam tangan, dan produk mewah.',
    fullDescription:
      'Koleksi 50 panggung mockup 4K UHD (3840 x 2160 px) bertema batu obsidian gelap, marmer hitam matte, dan garis emas metalik dengan tata cahaya dramatis. Dirancang untuk menaikkan nilai visual produk premium seperti parfum, jam tangan, perhiasan, dan kemasan edisi terbatas.',
    behanceUrl:
      'https://www.behance.net/gallery/260236483/Dark-Obsidian-Gold-50-4K-Mockup-Stages-(Vol-03)',
    ...buildProductMedia('prod-17'),
    palette: ['#334155', '#d97706'],
  },
  {
    id: 'prod-18',
    title: 'Ramadan & Eid Ornaments - 50 3D PNGs (Vol. 06)',
    volume: 'Vol. 06',
    categoryId: 'elements',
    category: '3D Elements & Props',
    assetCount: '50 Assets',
    format: 'PNG Transparan 3D',
    resolution: 'High-Res Render',
    summary:
      '50 ornamen 3D Ramadan dan Idul Fitri berlatar transparan seperti lentera, bulan sabit, dan kubah untuk banner dan ucapan digital.',
    fullDescription:
      'Paket 50 ornamen 3D bertema Ramadan dan Idul Fitri mencakup lentera fanoos, bulan sabit emas, bintang geometris, ketupat, hingga kubah masjid berfinishing elegan. Seluruh file berlatar transparan murni (PNG 2048px, 1024px, dan WebP 512px) siap langsung disusun untuk poster, banner promo, dan kartu ucapan.',
    behanceUrl:
      'https://www.behance.net/gallery/260286009/Ramadan-Eid-Ornaments-50-3D-PNGs-(Vol-06)',
    ...buildProductMedia('prod-18'),
    palette: ['#059669', '#eab308'],
  },
  {
    id: 'prod-19',
    title: 'Glossy 3D Numbers & Badges - 50 PNGs (Vol. 05)',
    volume: 'Vol. 05',
    categoryId: 'elements',
    category: '3D Elements & Props',
    assetCount: '50 Assets',
    format: 'PNG Transparan 3D',
    resolution: 'High-Res Render',
    summary:
      '50 angka dan lencana promo 3D bergaya glossy untuk menonjolkan diskon, pencapaian angka, dan highlight kampanye.',
    fullDescription:
      'Koleksi 50 angka, simbol mata uang, persen, tanda seru, serta lencana 3D bertekstur glossy chrome dan warna cerah. Sangat praktis untuk menyorot promo diskon, angka statistik pada deck presentasi, countdown peluncuran, maupun thumbnail konten media sosial (PNG 2048px, 1024px, WebP 512px).',
    behanceUrl:
      'https://www.behance.net/gallery/260285949/Glossy-3D-Numbers-Badges-50-PNGs-(Vol-05)',
    ...buildProductMedia('prod-19'),
    palette: ['#2563eb', '#a855f7'],
  },
  {
    id: 'prod-20',
    title: 'Botanical Leaves & Flowers - 50 3D PNGs (Vol. 04)',
    volume: 'Vol. 04',
    categoryId: 'elements',
    category: '3D Elements & Props',
    assetCount: '50 Assets',
    format: 'PNG Transparan 3D',
    resolution: 'High-Res Render',
    summary:
      '50 elemen 3D dedaunan tropis dan bunga berlatar transparan untuk memperkaya komposisi poster, kemasan, dan landing page.',
    fullDescription:
      'Set 50 elemen 3D botani terdiri dari daun monstera, palem, pakis, eucalyptus, hingga kelopak bunga dengan tekstur permukaan organik realistis. Sudah dipotong rapi pada latar transparan (PNG 2048px, 1024px, WebP 512px) untuk komposisi poster, header website natural, dan desain kemasan.',
    behanceUrl:
      'https://www.behance.net/gallery/260245539/Botanical-Leaves-Flowers-50-3D-PNGs-(Vol-04)',
    ...buildProductMedia('prod-20'),
    palette: ['#10b981', '#0284c7'],
  },
  {
    id: 'prod-21',
    title: 'Food, Coffee & Cafe - 50 3D Props PNG (Vol. 03)',
    volume: 'Vol. 03',
    categoryId: 'elements',
    category: '3D Elements & Props',
    assetCount: '50 Assets',
    format: 'PNG Transparan 3D',
    resolution: 'High-Res Render',
    summary:
      '50 properti 3D cangkir kopi, pastry, dan perlengkapan kafe siap tempel untuk promosi kuliner dan aplikasi pemesanan.',
    fullDescription:
      '50 properti 3D kuliner dan kafe mencakup iced caramel macchiato, matcha latte, cappuccino, croissant renyah, boba, serta perlengkapan seduh kopi. Dirender beresolusi tinggi dengan latar transparan bersih (PNG 2048px, 1024px, WebP 512px) untuk kampanye kedai kopi, menu digital, dan iklan F&B.',
    behanceUrl:
      'https://www.behance.net/gallery/260245459/Food-Coffee-Cafe-50-3D-Props-PNG-(Vol-03)',
    ...buildProductMedia('prod-21'),
    palette: ['#b45309', '#f97316'],
  },
  {
    id: 'prod-22',
    title: 'Liquid Glass & Chrome - 50 3D Shapes (Vol. 02)',
    volume: 'Vol. 02',
    categoryId: 'elements',
    category: '3D Elements & Props',
    assetCount: '50 Assets',
    format: 'PNG Transparan 3D',
    resolution: 'High-Res Render',
    summary:
      '50 bentuk abstrak kaca cair dan krom 3D untuk aksen hero website modern, identitas visual startup, dan presentasi kreatif.',
    fullDescription:
      'Koleksi 50 bentuk geometris dan organik 3D bergaya kaca cair (liquid glass), krom cair, cincin melayang, hingga bola kristal holografis. Seluruh objek berlatar transparan murni (PNG 2048px, 1024px, dan WebP 512px) yang menyatu rapi di website modern, deck produk teknologi, maupun poster editorial.',
    behanceUrl:
      'https://www.behance.net/gallery/260236919/Liquid-Glass-Chrome-50-3D-Shapes-(Vol-02)',
    ...buildProductMedia('prod-22'),
    palette: ['#3b82f6', '#8b5cf6'],
  },
  {
    id: 'prod-23',
    title: 'Black Friday & Mega Sale - 50 4K Banners (Vol. 03)',
    volume: 'Vol. 03',
    categoryId: 'banners',
    category: 'Seasonal Banners',
    assetCount: '50 Assets',
    format: '4K Promo Banners',
    resolution: '3840 × 2160 px',
    summary:
      '50 template latar banner 4K bertema Black Friday dan Mega Sale untuk hero e-commerce, iklan digital, dan flash sale.',
    fullDescription:
      '50 latar banner promosi 4K UHD (3840 x 2160 px) bertema Black Friday dan Mega Sale dengan komposisi obsidian gelap, sorot emas metalik, dan aksen merah crimson yang menyisakan ruang kosong lega bagi tipografi diskon Anda. Siap langsung dipakai untuk hero e-commerce, kampanye flash sale, dan iklan digital.',
    behanceUrl:
      'https://www.behance.net/gallery/260285879/Black-Friday-Mega-Sale-50-4K-Banners-(Vol-03)',
    ...buildProductMedia('prod-23'),
    palette: ['#4f46e5', '#e11d48'],
  },
  {
    id: 'prod-24',
    title: 'Christmas & New Year - 50 4K Banners (Vol. 02)',
    volume: 'Vol. 02',
    categoryId: 'banners',
    category: 'Seasonal Banners',
    assetCount: '50 Assets',
    format: '4K Promo Banners',
    resolution: '3840 × 2160 px',
    summary:
      '50 latar banner 4K bertema Natal dan Tahun Baru siap pakai untuk kampanye akhir tahun, newsletter, dan media sosial.',
    fullDescription:
      'Koleksi 50 latar banner 4K UHD (3840 x 2160 px) bertema Natal dan perayaan Tahun Baru dengan pencahayaan bokeh hangat, ornamen musim dingin, serta area teks yang bersih. Praktis digunakan untuk kampanye liburan akhir tahun, header newsletter, banner toko online, hingga kartu ucapan korporat.',
    behanceUrl:
      'https://www.behance.net/gallery/260237019/Christmas-New-Year-50-4K-Banners-(Vol-02)',
    ...buildProductMedia('prod-24'),
    palette: ['#dc2626', '#059669'],
  },
];
