import React from 'react';

export default function AboutSection({ skillCategories, onNavigate }) {
  return (
    <section
      id="tentang"
      aria-labelledby="heading-tentang"
      className="scroll-mt-16 pb-16 md:pb-24"
    >
      <h2
        id="heading-tentang"
        className="mb-6 text-sm font-bold tracking-widest text-[var(--text-primary)] uppercase"
      >
        Tentang
      </h2>

      <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15.5px]">
        <p>
          Saya senang mengubah alur bisnis dan birokrasi yang rumit menjadi aplikasi web yang terasa sederhana saat digunakan. Fokus saya sebagai Full-Stack Web Developer ada di kedua sisi sekaligus: merancang{' '}
          <a
            href="#proyek"
            onClick={(e) => onNavigate('proyek', e)}
            className="highlight-link"
          >
            struktur database dan logika backend
          </a>{' '}
          yang rapi di balik layar, lalu membungkusnya dengan antarmuka yang cepat, bersih, serta nyaman diakses di berbagai perangkat.
        </p>
        <p>
          Sejak mendalami rekayasa perangkat lunak di bangku Informatika Universitas Ahmad Dahlan hingga menangani berbagai{' '}
          <a
            href="#pengalaman"
            onClick={(e) => onNavigate('pengalaman', e)}
            className="highlight-link"
          >
            sistem skala produksi
          </a>{' '}
          saat ini, proyek yang saya bangun banyak bersentuhan langsung dengan operasional nyata. Mulai dari memetakan data layanan publik dan sebaran UMKM di atas peta geospasial (GIS), mendigitalkan pembukuan akuntansi koperasi, hingga merancang platform ujian online (CBT) yang terhubung langsung dengan payment gateway dan pencairan komisi otomatis.
        </p>
        <p>
          Sehari-hari saya paling sering merakit sistem menggunakan kombinasi Laravel, Inertia.js, React, TypeScript, dan Tailwind CSS. Buat saya, aplikasi yang bagus bukan cuma soal fitur yang jalan hari ini, tapi juga kode modular yang mudah dirawat tim, kueri database yang hemat beban server, serta keamanan akses data yang ketat.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-[var(--border-glass)] bg-white p-5 shadow-2xs">
        <h3 className="text-xs font-bold tracking-widest text-[var(--text-primary)] uppercase">
          Keahlian &amp; Teknologi
        </h3>
        <div className="mt-4 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {skillCategories.map((group) => (
            <div key={group.category}>
              <h4 className="mb-2.5 text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase">
                {group.category}
              </h4>
              <ul className="fancy-list space-y-1.5 text-xs text-[var(--text-secondary)]">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
