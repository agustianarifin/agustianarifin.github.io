export const NAV_SECTIONS = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'produk', label: 'Produk' },
  { id: 'kontak', label: 'Kontak' },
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
    category: 'Data & Tools',
    items: [
      { id: 'mysql', name: 'MySQL', detail: 'Relational DB', icon: 'mysql', color: '#4479A1' },
      { id: 'postgresql', name: 'PostgreSQL', detail: 'Relational DB', icon: 'postgresql', color: '#3358CC' },
      { id: 'redis', name: 'Redis', detail: 'Cache & Queue', icon: 'redis', color: '#DC2626' },
      { id: 'sqlite', name: 'SQLite', detail: 'Embedded DB', icon: 'sqlite', color: '#003B57' },
      { id: 'payment', name: 'Payment Gateway', detail: 'Duitku & BIFAST', icon: 'payment', color: '#0f172a' },
      { id: 'whatsapp', name: 'WhatsApp Gateway', detail: 'Notifications', icon: 'whatsapp', color: '#15803D' },
      { id: 'pest', name: 'Pest PHP & Larastan', detail: 'Testing & Analysis', icon: 'pest', color: '#7E22CE' },
      { id: 'git', name: 'Git', detail: 'Version Control', icon: 'git', color: '#E03124' },
      { id: 'github', name: 'GitHub', detail: 'Collaboration & CI', icon: 'github', color: '#181717' },
      { id: 'vite', name: 'Vite', detail: 'Frontend Build', icon: 'vite', color: '#6D28D9' },
    ],
  },
];

export const EXPERIENCE_LIST = [
  {
    id: 'exp-1',
    periodLabel: 'Nov 2024 - Sekarang',
    role: 'Full-Stack Web Developer',
    company: 'PT Razen Teknologi Indonesia',
    highlight:
      'Membangun ekosistem e-Government GIS lintas dinas Madiun (Laravel 13 + React 19) dan platform CBT 21 modul terintegrasi Duitku.',
    bullets: [
      'Mengembangkan ekosistem Sistem Informasi Terpadu (SIT) e-Government lintas dinas di Kabupaten Madiun (Dinsos, Disnaker, dan Dinas Perdagkopum) berbasis Laravel 13, Inertia.js v3, React 19, dan TypeScript.',
      'Membangun modul pemetaan geospasial (Leaflet GIS), generator dokumen PDF sertifikat ber-QR Code & CV Builder, sistem ujian CBT, hingga asisten AI Chatbot layanan publik.',
      'Merancang arsitektur modular 21 package internal (razen/*) pada platform bimbingan belajar online dengan integrasi payment gateway Duitku, pencairan komisi BIFAST, dan proteksi batas perangkat (Device Lockshield).',
    ],
    technologies: [
      'Laravel 13',
      'React 19',
      'TypeScript',
      'Inertia.js',
      'Tailwind CSS',
      'Leaflet GIS',
      'Laravel Reverb',
      'MySQL',
    ],
  },
  {
    id: 'exp-2',
    periodLabel: 'Jul 2023 - Agu 2024',
    role: 'Full-Stack Web Developer',
    company: 'Koperasi Bank Difabel Yogyakarta',
    highlight:
      'Mendigitalkan pembukuan akuntansi & simpan pinjam koperasi berbasis Laravel + RBAC, terbit di Jurnal Dinamisia.',
    bullets: [
      'Merancang dan mengimplementasikan sistem informasi akuntansi serta manajemen simpan pinjam berbasis web untuk menggantikan pembukuan manual koperasi pemberdayaan penyandang disabilitas.',
      'Mengoptimalkan relasi kueri Eloquent ORM untuk pelaporan arus kas dan jurnal transaksi, serta menerapkan kontrol akses berbasis peran (RBAC) bagi pengurus dan anggota.',
      'Berkontribusi sebagai co-author publikasi ilmiah bersama tim Universitas Ahmad Dahlan pada jurnal terakreditasi Dinamisia (DOI: 10.31849/dinamisia.v8i5.21395).',
    ],
    technologies: [
      'Laravel',
      'PHP',
      'MySQL',
      'Eloquent ORM',
      'Tailwind CSS',
      'RBAC',
    ],
  },
  {
    id: 'exp-3',
    periodLabel: 'Mar 2024 - Apr 2024',
    role: 'Back-End Web Developer',
    company: 'CV. iFusion Tech',
    highlight:
      'Mengembangkan RESTful API Laravel dan memangkas waktu respons endpoint hingga 25% lewat optimasi indeks & eager loading.',
    bullets: [
      'Mengembangkan layanan RESTful API menggunakan Laravel untuk kebutuhan integrasi aplikasi frontend dan pertukaran data terstruktur.',
      'Merestrukturisasi indeks tabel dan strategi eager loading pada kueri database sehingga memangkas waktu respons endpoint API hingga 25%.',
    ],
    technologies: ['Laravel', 'PHP', 'RESTful API', 'MySQL', 'Postman'],
  },
  {
    id: 'exp-4',
    periodLabel: 'Apr 2023 - Agu 2023',
    role: 'Full-Stack Web Developer',
    company: 'SMA Negeri 1 Patuk',
    highlight:
      'Membangun Aplikasi Monitoring Akademik Online (Laravel + React.js) untuk presensi dan rekap nilai terpusat.',
    bullets: [
      'Membangun Aplikasi Monitoring Akademik Online untuk memantau presensi kehadiran, perkembangan belajar, dan rekapitulasi penilaian siswa secara terpusat.',
      'Mengintegrasikan backend Laravel dengan antarmuka React.js agar guru, siswa, dan wali murid dapat memeriksa laporan akademik secara langsung.',
    ],
    technologies: ['Laravel', 'React.js', 'REST API', 'MySQL', 'JavaScript'],
  },
  {
    id: 'exp-5',
    periodLabel: 'Jan 2023 - Mei 2023',
    role: 'Back-End Web Developer',
    company: 'PT. Global Rinjani Destination',
    highlight:
      'Merancang booking engine paket tur wisata Lombok, skema relasi transaksi, serta autentikasi pelanggan dan admin.',
    bullets: [
      'Merancang alur pemesanan (booking engine) paket tur wisata Lombok mulai dari pemilihan jadwal, kalkulasi kuota peserta, hingga manajemen status reservasi.',
      'Menyusun skema relasi database transaksi perjalanan dan sistem autentikasi bagi pelanggan maupun administrator operasional.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'Authentication'],
  },
];

export const EXHIBITS = [
  {
    id: 'katalog-01',
    featured: true,
    title: 'SIT Dinas Sosial Kab. Madiun',
    editorialTag: 'GIS Kesejahteraan Sosial, Penyaluran Bansos & AI Chatbot',
    year: '2025',
    category: 'e-Government & GIS',
    statusBadge: 'Sistem Produksi e-Gov',
    image: '/exhibits/exhibit-01.svg',
    stageImage: '/exhibits/stage-01.webp',
    imageAlt:
      'Diagram arsitektur SIT Dinas Sosial Kabupaten Madiun menampilkan peta GIS DTKS/PMKS, alur penyaluran bansos, dan modul AI Chatbot layanan publik',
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
    image: '/exhibits/exhibit-02.svg',
    stageImage: '/exhibits/stage-02.webp',
    imageAlt:
      'Diagram arsitektur SIT Dinas Tenaga Kerja Kabupaten Madiun menampilkan CV & Portfolio Builder, portal lowongan kerja, LMS pelatihan, dan verifikasi sertifikat QR',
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
    image: '/exhibits/exhibit-03.svg',
    stageImage: '/exhibits/stage-03.webp',
    imageAlt:
      'Diagram arsitektur Platform Bimbel Online Ladida menampilkan 21 package modular razen/*, mesin CBT, payment gateway Duitku, dan kliring komisi BIFAST',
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
    image: '/exhibits/exhibit-04.svg',
    stageImage: '/exhibits/stage-04.webp',
    imageAlt:
      'Peta sebaran GIS UMKM SIT Dinas Perdagkopum Kabupaten Madiun menampilkan klaster kecamatan, verifikasi legalitas NIB, dan analitik katalog produk',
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
    image: '/exhibits/exhibit-05.svg',
    imageAlt:
      'Dasbor analitik SignSmart v2 menampilkan grafik emisi Gas Rumah Kaca lintas 5 sektor untuk DLH, 11 OPD, dan 12 perusahaan industri di Madiun',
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
    image: '/exhibits/exhibit-06.svg',
    imageAlt:
      'Skema Sistem Informasi Akuntansi Koperasi Bank Difabel Yogyakarta menampilkan modul jurnal umum, buku besar, laporan arus kas, dan referensi DOI jurnal Dinamisia',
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
    behanceUrl:
      'https://www.behance.net/gallery/260286085/Gaming-Esports-Web3-50-3D-UI-Icons-(Vol-14)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260245595/Green-Energy-ESG-50-3D-UI-Icons-(Vol-13)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260236987/Food-Cafe-Culinary-50-3D-UI-Icons-(Vol-12)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260285679/Corporate-Clean-Blue-50-4K-Backgrounds-(Vol-08)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260245287/Islamic-Geometric-Luxury-50-Backgrounds-(Vol-07)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260245229/Vibrant-Holo-Synthwave-50-Backgrounds-(Vol-06)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260236693/Sunlit-Botanical-Bokeh-50-Backgrounds-(Vol-05)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260236651/Paper-Shadow-Linen-50-4K-Backgrounds-(Vol-04)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260285825/Frosted-Fluted-Glass-50-4K-Textures-(Vol-05)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260285761/Silk-Linen-Velvet-50-4K-Textures-(Vol-04)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260245393/Brushed-Metal-Chrome-50-4K-Textures-(Vol-03)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260236805/Marble-Terrazzo-Travertine-50-Textures-(Vol-02)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260285563/Futuristic-Chrome-Neon-50-4K-Stages-(Vol-07)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260245169/Coastal-Sand-Stone-50-4K-Mockup-Stages-(Vol-06)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260245125/Botanical-Wood-Daylight-50-4K-Mockups-(Vol-05)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260236589/Pastel-Minimalist-Arches-50-4K-Mockups-(Vol-04)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260236483/Dark-Obsidian-Gold-50-4K-Mockup-Stages-(Vol-03)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260286009/Ramadan-Eid-Ornaments-50-3D-PNGs-(Vol-06)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260285949/Glossy-3D-Numbers-Badges-50-PNGs-(Vol-05)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260245539/Botanical-Leaves-Flowers-50-3D-PNGs-(Vol-04)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260245459/Food-Coffee-Cafe-50-3D-Props-PNG-(Vol-03)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260236919/Liquid-Glass-Chrome-50-3D-Shapes-(Vol-02)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260285879/Black-Friday-Mega-Sale-50-4K-Banners-(Vol-03)',
    showcaseImage: null,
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
    behanceUrl:
      'https://www.behance.net/gallery/260237019/Christmas-New-Year-50-4K-Banners-(Vol-02)',
    showcaseImage: null,
    palette: ['#dc2626', '#059669'],
  },
];
