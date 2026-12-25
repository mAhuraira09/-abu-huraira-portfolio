import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, Send } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import type { contentEn } from '../data/content.en';

interface ContactSectionProps {
  t: typeof contentEn.contact;
}

function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function ContactSection({ t }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const isWeb3FormsReady =
    siteConfig.contact.formProvider === 'web3forms' && Boolean(siteConfig.contact.web3formsAccessKey);
  const isFormspreeReady =
    siteConfig.contact.formProvider === 'formspree' && Boolean(siteConfig.contact.formspreeEndpoint);
  const isFormConfigured = isWeb3FormsReady || isFormspreeReady;
  const hasPublicEmail = Boolean(siteConfig.contact.publicEmail.trim());
  const safeSocials = siteConfig.socials.filter((s) => isSafeExternalUrl(s.url));
  const hasSocials = safeSocials.length > 0;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isFormConfigured) return;

    setStatus('sending');
    try {
      let response: Response;
      if (isWeb3FormsReady) {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: siteConfig.contact.web3formsAccessKey,
            name,
            email,
            message,
          }),
        });
      } else {
        response = await fetch(siteConfig.contact.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
      }

      if (response.ok) {
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1440px] border-t border-gunmetal/70 px-5 py-20 sm:px-8 md:py-28 lg:px-16"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left info column */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-energy">{t.eyebrow}</p>
          <h2 className="mt-3 font-display text-5xl font-bold uppercase tracking-[0.04em] metallic-text sm:text-6xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base text-silver">{t.subtitle}</p>

          {!isFormConfigured && !hasPublicEmail && (
            <div className="mt-7 border border-gunmetal bg-titanium/70 p-4 sm:p-5 chamfer-sm">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-energy">
                {t.statusNotConfigured}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-silver">
                {t.statusNotConfiguredBody}
              </p>
            </div>
          )}

          <div className="mt-8 space-y-5">
            <div className="border-t border-gunmetal/70 pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-silver/80">
                {t.emailLabel}
              </p>
              {hasPublicEmail ? (
                <a
                  href={`mailto:${siteConfig.contact.publicEmail}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-base text-frost transition-colors hover:text-energy"
                >
                  <Mail className="h-4 w-4 text-energy" />
                  <span>{siteConfig.contact.publicEmail}</span>
                </a>
              ) : (
                <p className="mt-1.5 text-sm text-silver/80">{t.emailEmpty}</p>
              )}
            </div>

            {hasSocials ? (
              <div className="border-t border-gunmetal/70 pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-silver/80">
                  {t.socialsLabel}
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {safeSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 border border-gunmetal bg-titanium px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-frost transition-colors hover:border-energy/60 hover:text-energy chamfer-sm"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <div className="border-t border-gunmetal/70 pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-silver/80">
                  {t.socialsLabel}
                </p>
                <p className="mt-1.5 text-sm text-silver/80">{t.socialsEmpty}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right form column */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="border border-gunmetal bg-titanium/65 p-5 sm:p-8 chamfer"
          >
            <h3 className="font-display text-3xl font-semibold uppercase tracking-wide text-frost">
              {t.formTitle}
            </h3>

            {!isFormConfigured && (
              <p className="mt-3 border-l-2 border-reactor bg-obsidian/70 px-3.5 py-2.5 text-sm text-silver">
                <strong className="text-frost">{t.formNoticePrefix}</strong> {t.formNoticeBody}
              </p>
            )}

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-silver"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="min-h-[48px] w-full border border-gunmetal bg-obsidian px-4 py-3 text-base text-frost placeholder:text-silver/45 transition-colors focus:border-energy/70 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-silver"
                >
                  {t.emailInputLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="min-h-[48px] w-full border border-gunmetal bg-obsidian px-4 py-3 text-base text-frost placeholder:text-silver/45 transition-colors focus:border-energy/70 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-silver"
              >
                {t.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.messagePlaceholder}
                className="w-full border border-gunmetal bg-obsidian px-4 py-3 text-base text-frost placeholder:text-silver/45 transition-colors focus:border-energy/70 focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={!isFormConfigured || status === 'sending'}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-energy/75 bg-reactor/25 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-frost transition-colors hover:bg-reactor/45 disabled:cursor-not-allowed disabled:border-gunmetal disabled:bg-obsidian/70 disabled:text-silver/60 chamfer-sm"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{status === 'sending' ? t.sendingBtn : t.submitBtn}</span>
              </button>

              {hasPublicEmail ? (
                <a
                  href={`mailto:${siteConfig.contact.publicEmail}?subject=${encodeURIComponent(
                    `Portfolio Inquiry from ${name || 'Visitor'}`
                  )}&body=${encodeURIComponent(message)}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-gunmetal bg-obsidian px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-silver transition-colors hover:border-energy/50 hover:text-frost chamfer-sm"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{t.mailtoBtn}</span>
                </a>
              ) : (
                <span className="text-xs text-silver/70">{t.mailtoDisabled}</span>
              )}
            </div>

            {status === 'sent' && (
              <p className="mt-4 text-sm text-energy" role="status">
                {t.sentSuccess}
              </p>
            )}
            {status === 'error' && (
              <p className="mt-4 text-sm text-frost" role="alert">
                {t.sentError}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
