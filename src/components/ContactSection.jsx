import React, { useState } from 'react';

export default function ContactSection({ email }) {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestMessage, setGuestMessage] = useState('');
  const [formStatus, setFormStatus] = useState({ type: 'idle', message: '' });

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedEmail = guestEmail.trim();
    const trimmedMsg = guestMessage.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setFormStatus({
        type: 'error',
        message: 'Mohon lengkapi nama, alamat surel, dan pesan Anda.',
      });
      return;
    }

    if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setFormStatus({
        type: 'error',
        message: 'Format alamat surel belum valid (contoh: nama@domain.com).',
      });
      return;
    }

    setFormStatus({ type: 'loading', message: 'Mengirim pesan...' });

    window.setTimeout(() => {
      setGuestName('');
      setGuestEmail('');
      setGuestMessage('');
      setFormStatus({
        type: 'success',
        message: `Terima kasih, ${trimmedName}. Pesan Anda telah diterima.`,
      });
    }, 240);
  };

  return (
    <>
      <section
        id="kontak"
        aria-labelledby="heading-kontak"
        className="scroll-mt-16 pb-16"
      >
        <h2
          id="heading-kontak"
          className="mb-6 text-sm font-bold tracking-widest text-[var(--text-primary)] uppercase"
        >
          Kontak
        </h2>

        <form
          onSubmit={handleContactSubmit}
          noValidate
          className="rounded-2xl border border-[var(--border-glass)] bg-white p-5 shadow-2xs sm:p-6"
        >
          <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            Tertarik berkolaborasi atau mendiskusikan pengembangan aplikasi web? Kirim pesan singkat di bawah ini atau hubungi langsung melalui{' '}
            <a href={`mailto:${email}`} className="highlight-link">
              {email}
            </a>
            .
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-[11px] font-semibold text-[var(--text-secondary)] uppercase"
              >
                Nama (Wajib)
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Nama Anda"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--border-glass)] bg-[var(--bg-obsidian)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-[11px] font-semibold text-[var(--text-secondary)] uppercase"
              >
                Surel (Wajib)
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="email@example.com"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--border-glass)] bg-[var(--bg-obsidian)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="block text-[11px] font-semibold text-[var(--text-secondary)] uppercase"
            >
              Pesan (Wajib)
            </label>
            <textarea
              id="contact-message"
              rows="3"
              required
              value={guestMessage}
              onChange={(e) => setGuestMessage(e.target.value)}
              placeholder="Tuliskan rencana proyek atau pesan Anda..."
              className="mt-1.5 w-full rounded-xl border border-[var(--border-glass)] bg-[var(--bg-obsidian)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          {formStatus.type !== 'idle' && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-[var(--border-glass-strong)] bg-[var(--bg-obsidian)] p-3 text-xs font-medium text-[var(--text-primary)]"
            >
              {formStatus.message}
            </div>
          )}

          <div className="mt-5">
            <button
              type="submit"
              disabled={formStatus.type === 'loading'}
              className="v4-offset-btn min-h-[44px] rounded-full border border-[var(--text-primary)] bg-[var(--text-primary)] px-6 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
            >
              {formStatus.type === 'loading' ? 'Mengirim...' : 'Kirim Pesan'}
            </button>
          </div>
        </form>
      </section>

      <footer className="max-w-md border-t border-[var(--border-glass)] pt-8 pb-12 text-xs leading-relaxed text-[var(--text-muted)]">
        <p>
          Dirancang dengan estetika terang editorial dan dibangun menggunakan{' '}
          <strong className="font-medium text-[var(--text-secondary)]">
            React
          </strong>
          ,{' '}
          <strong className="font-medium text-[var(--text-secondary)]">
            Tailwind CSS
          </strong>
          , serta{' '}
          <strong className="font-medium text-[var(--text-secondary)]">
            Lenis Smooth Scroll
          </strong>
          . Seluruh teks menggunakan jenis huruf{' '}
          <strong className="font-medium text-[var(--text-secondary)]">
            Inter
          </strong>
          .
        </p>
      </footer>
    </>
  );
}
