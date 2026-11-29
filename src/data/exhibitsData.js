export const NAV_SECTIONS = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'proyek', label: 'Proyek' },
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
  ],
};

export const SKILL_CATEGORIES = [
  {
    category: 'Languages',
    items: [
      'PHP (8.2 / 8.3)',
      'TypeScript',
      'JavaScript (ES6+)',
      'SQL',
      'HTML5 & CSS3',
    ],
  },
  {
    category: 'Backend',
    items: [
      'Laravel (v11 - v13)',
      'Inertia.js (v1 - v3)',
      'RESTful API & Sanctum',
      'Laravel Reverb (WS)',
      'Modular Monolith & RBAC',
    ],
  },
  {
    category: 'Frontend & UI',
    items: [
      'React (v18 & v19)',
      'Next.js (App Router)',
      'Tailwind CSS (v3 & v4)',
      'shadcn/ui & Radix UI',
      'Leaflet GIS & Three.js',
    ],
  },
  {
    category: 'Data & Tools',
    items: [
      'MySQL & PostgreSQL',
      'Redis & SQLite',
      'Payment & WA Gateway',
      'Pest PHP & Larastan',
      'Git, GitHub & Vite',
    ],
  },
];

export const EXPERIENCE_LIST = [
  {
    id: 'exp-1',
    periodLabel: 'Nov 2024 - Sekarang',
    role: 'Full-Stack Web Developer',
    company: 'PT Razen Teknologi Indonesia',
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
