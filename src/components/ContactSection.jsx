import React, { useState } from 'react';

export default function ContactSection({ email, onOpenDetail }) {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestMessage, setGuestMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formStatus, setFormStatus] = useState({ type: 'idle', message: '' });
  const [draftMailto, setDraftMailto] = useState('');
  const [draftPlainText, setDraftPlainText] = useState('');
  const [copiedState, setCopiedState] = useState('');

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedState(key);
      window.setTimeout(() => setCopiedState(''), 2200);
    } catch {
      setCopiedState('');
    }
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedEmail = guestEmail.trim();
    const trimmedMsg = guestMessage.trim();
    const nextErrors = {};

    if (!trimmedName) nextErrors.name = 'Nama wajib diisi.';
    if (!trimmedEmail) {
      nextErrors.email = 'Alamat surel wajib diisi.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Format surel belum valid (contoh: nama@domain.com).';
    }
    if (!trimmedMsg) nextErrors.message = 'Pesan wajib diisi.';

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormStatus({
        type: 'error',
        message: 'Mohon periksa kolom yang ditandai sebelum mengirim.',
      });
      return;
    }

    setFieldErrors({});
    setFormStatus({ type: 'loading', message: 'Menyiapkan draf surel...' });

    const subject = `Diskusi Proyek dari ${trimmedName}`;
    const body = `Halo Agustian,\n\nNama: ${trimmedName}\nSurel: ${trimmedEmail}\n\nPesan:\n${trimmedMsg}`;
    const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setDraftMailto(mailtoHref);
    setDraftPlainText(`Kepada: ${email}\nSubjek: ${subject}\n\n${body}`);

    window.setTimeout(() => {
      setGuestName('');
      setGuestEmail('');
      setGuestMessage('');
      setFormStatus({
        type: 'success',
        message: `Draf pesan dari ${trimmedName} siap dikirim ke ${email}.`,
      });
    }, 180);
  };

  return (
    <section
      id="contact"
      aria-labelledby="heading-kontak"
      className="flex scroll-mt-24 flex-col justify-between gap-5 py-16 lg:py-24"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="heading-kontak"
            className="text-xs font-bold tracking-widest text-[var(--text-primary)] uppercase"
          >
            Kontak
          </h2>
          <span
            className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono-code text-[11px] font-semibold"
            style={{
              backgroundColor: 'var(--status-active-bg)',
              color: 'var(--status-active-text)',
              borderColor: 'var(--status-active-border)',
            }}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--status-active-dot)' }}
            />
            Terbuka untuk Kolaborasi
          </span>
        </div>

        {/* Quick Direct Channel & Availability Strip */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className="crystal-card flex items-center justify-between gap-3 rounded-2xl p-4">
            <div className="min-w-0">
              <p className="font-mono-code text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                Surel Langsung
              </p>
              <a
                href={`mailto:${email}`}
                className="highlight-link font-mono-code mt-1 block truncate text-xs sm:text-[13px]"
              >
                {email}
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(email, 'email')}
              aria-live="polite"
              className="btn-crystal-glass inline-flex min-h-[44px] shrink-0 items-center rounded-xl px-3.5 text-xs font-semibold"
            >
              {copiedState === 'email' ? 'Tersalin ✓' : 'Salin'}
            </button>
          </div>

          <div className="crystal-card rounded-2xl p-4">
            <p className="font-mono-code text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Fokus Proyek &amp; Lokasi
            </p>
            <p className="mt-1 text-xs font-bold text-[var(--text-primary)] sm:text-[13px]">
              Yogyakarta, Indonesia · WIB (UTC+7)
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
              Full-Stack Laravel/React, GIS, CBT &amp; Aset Digital
            </p>
          </div>
        </div>

        <form
          onSubmit={handleContactSubmit}
          noValidate
          className="crystal-card rounded-2xl p-5 sm:p-6"
        >
          <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            Tertarik berkolaborasi atau mendiskusikan pengembangan aplikasi web? Tuliskan detail singkat proyek di bawah untuk langsung menyiapkan draf surel.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="font-mono-code block text-[11px] font-semibold text-[var(--text-secondary)] uppercase"
              >
                Nama (Wajib)
              </label>
              <input
                id="contact-name"
                type="text"
                required
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? 'error-contact-name' : undefined}
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  if (fieldErrors.name) {
                    setFieldErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                placeholder="Nama Anda"
                className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-[var(--bg-input)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${
                  fieldErrors.name
                    ? 'border-[var(--status-error-border)]'
                    : 'border-[var(--border-glass)]'
                }`}
              />
              {fieldErrors.name ? (
                <p
                  id="error-contact-name"
                  className="mt-1 text-xs font-medium"
                  style={{ color: 'var(--status-error-text)' }}
                >
                  {fieldErrors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="font-mono-code block text-[11px] font-semibold text-[var(--text-secondary)] uppercase"
              >
                Surel (Wajib)
              </label>
              <input
                id="contact-email"
                type="email"
                required
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'error-contact-email' : undefined}
                value={guestEmail}
                onChange={(e) => {
                  setGuestEmail(e.target.value);
                  if (fieldErrors.email) {
                    setFieldErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="email@example.com"
                className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-[var(--bg-input)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${
                  fieldErrors.email
                    ? 'border-[var(--status-error-border)]'
                    : 'border-[var(--border-glass)]'
                }`}
              />
              {fieldErrors.email ? (
                <p
                  id="error-contact-email"
                  className="mt-1 text-xs font-medium"
                  style={{ color: 'var(--status-error-text)' }}
                >
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="font-mono-code block text-[11px] font-semibold text-[var(--text-secondary)] uppercase"
            >
              Pesan (Wajib)
            </label>
            <textarea
              id="contact-message"
              rows="5"
              required
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={
                fieldErrors.message ? 'error-contact-message' : undefined
              }
              value={guestMessage}
              onChange={(e) => {
                setGuestMessage(e.target.value);
                if (fieldErrors.message) {
                  setFieldErrors((prev) => ({ ...prev, message: undefined }));
                }
              }}
              placeholder="Tuliskan rencana proyek, kebutuhan sistem, atau pesan Anda..."
              className={`mt-1.5 w-full rounded-xl border bg-[var(--bg-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${
                fieldErrors.message
                  ? 'border-[var(--status-error-border)]'
                  : 'border-[var(--border-glass)]'
              }`}
            />
            {fieldErrors.message ? (
              <p
                id="error-contact-message"
                className="mt-1 text-xs font-medium"
                style={{ color: 'var(--status-error-text)' }}
              >
                {fieldErrors.message}
              </p>
            ) : null}
          </div>

          {formStatus.type !== 'idle' ? (
            <div
              role="alert"
              className="mt-3.5 rounded-xl border p-3 text-xs font-medium"
              style={
                formStatus.type === 'error'
                  ? {
                      borderColor: 'var(--status-error-border)',
                      backgroundColor: 'var(--status-error-bg)',
                      color: 'var(--status-error-text)',
                    }
                  : formStatus.type === 'success'
                    ? {
                        borderColor: 'var(--status-active-border)',
                        backgroundColor: 'var(--status-active-bg)',
                        color: 'var(--status-active-text)',
                      }
                    : {
                        borderColor: 'var(--border-glass-strong)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                      }
              }
            >
              <p>{formStatus.message}</p>
              {formStatus.type === 'success' && draftMailto ? (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <a
                    href={draftMailto}
                    className="inline-flex min-h-[44px] items-center rounded-lg bg-[#065f46] px-3.5 text-xs font-semibold text-white transition hover:opacity-90"
                  >
                    Buka Aplikasi Surel ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(draftPlainText, 'draft')}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--status-active-border)] bg-[var(--bg-card)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--text-primary)]"
                  >
                    {copiedState === 'draft'
                      ? 'Isi Pesan Tersalin ✓'
                      : 'Salin Isi Pesan'}
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={formStatus.type === 'loading'}
              className="btn-crystal-primary min-h-[44px] rounded-full px-6 py-2 text-xs font-semibold disabled:opacity-50"
            >
              {formStatus.type === 'loading'
                ? 'Menyiapkan...'
                : 'Siapkan & Kirim Pesan'}
            </button>

            <span className="font-ui text-[11px] text-[var(--text-muted)]">
              React · Tailwind CSS · Three.js · Helvetica / Inter / Mulish
            </span>
          </div>
        </form>
      </div>

      {/* Bottom Selengkapnya Trigger aligned with Left Sidebar bottom row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-4">
        <span className="font-mono-code text-xs text-[var(--text-muted)]">
          Ruang lingkup kerja, jejaring sosial &amp; kanal toko digital
        </span>
        <button
          type="button"
          data-testid="more-kontak-btn"
          onClick={onOpenDetail}
          className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold"
        >
          <span>Selengkapnya</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
