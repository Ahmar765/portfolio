import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, Check, Copy, Mail, Phone, Send, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface SkillsAndContactProps {
  onOpenContact: () => void;
  onSelectDoor: (doorId: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

function RevealOnScroll({
  children,
  delayMs = 0,
  className = '',
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`${visible ? 'reveal-visible' : 'reveal-hidden'} ${className}`}
    >
      {children}
    </div>
  );
}

export function SkillsAndContact({
  onOpenContact,
  onSelectDoor,
  onScrollToSection,
}: SkillsAndContactProps) {
  return (
    <>
      {/* Skills & Tools Section */}
      <section className="mx-auto w-full max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16 pt-20 pb-16 md:pt-24 md:pb-20">
        <RevealOnScroll>
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f5f0eb]">
              Skills and tools
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {portfolioData.skillCategories.map((cat, idx) => (
            <RevealOnScroll key={cat.title} delayMs={idx * 90}>
              <div className="h-full rounded-2xl border border-white/[0.07] bg-[#161412]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                <h3 className="font-mono-code text-xs uppercase tracking-[0.16em] text-[#9a938b]">
                  {cat.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-[#1e1b18] px-3 py-1.5 text-xs font-medium text-[#e7e1da] transition-all hover:scale-105 hover:border-[#e87a24]/50 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delayMs={180}>
          <div className="mt-8 border-t border-white/[0.06] pt-6 font-mono-code text-xs text-[#78716c]">
            <span className="text-[#9a938b]">AI &amp; ML Experience: </span>
            <span>{portfolioData.currentlyLearning}</span>
          </div>
        </RevealOnScroll>
      </section>

      {/* Contact CTA Section */}
      <section id="contact" className="mx-auto w-full max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16 pt-12 pb-24">
        <RevealOnScroll>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#181614] to-[#121110] p-8 sm:p-14">
            <div className="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#9a938b]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>{portfolioData.availabilityLabel}</span>
            </div>

            <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.06]">
              <span className="block text-[#f5f0eb]">{portfolioData.contactHeadlineTop}</span>
              <span className="block font-serif-display italic font-normal text-[#e87a24]">
                {portfolioData.contactHeadlineAccent}
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#9a938b]">
              {portfolioData.contactDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenContact}
                className="group inline-flex items-center gap-3 rounded-full bg-[#f5f0eb] pl-5 pr-2 py-2 text-sm font-semibold text-[#11100f] transition-all hover:scale-[1.03] hover:bg-white cursor-pointer"
              >
                <span>Get in touch</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#11100f] text-[#f5f0eb] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => onScrollToSection('journey')}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-[#c4bdb5] transition-colors hover:border-white/25 hover:text-[#f5f0eb] cursor-pointer"
              >
                Read my story
              </button>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] bg-[#0e0d0c]">
        <div className="mx-auto w-full max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16 py-12">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="col-span-2 sm:col-span-1">
              <div className="text-sm font-semibold text-[#f5f0eb]">
                {portfolioData.fullName}
              </div>
              <p className="mt-1.5 text-xs text-[#9a938b]">{portfolioData.roleTitle}</p>
              <p className="mt-1 text-xs text-[#78716c] leading-relaxed">
                {portfolioData.locationYear}
              </p>
              <p className="mt-1 font-mono-code text-[11px] text-[#78716c]">
                {portfolioData.phone}
              </p>
            </div>

            <div>
              <div className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#78716c]">
                Projects
              </div>
              <ul className="mt-3 space-y-2 text-xs text-[#a8a199]">
                {portfolioData.doors.map((d) => (
                  <li key={d.id}>
                    <button
                      type="button"
                      onClick={() => onSelectDoor(d.id)}
                      className="transition-colors hover:text-[#f5f0eb] cursor-pointer"
                    >
                      {d.navLabel}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#78716c]">
                Navigate
              </div>
              <ul className="mt-3 space-y-2 text-xs text-[#a8a199]">
                <li>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="transition-colors hover:text-[#f5f0eb] cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection('doors')}
                    className="transition-colors hover:text-[#f5f0eb] cursor-pointer"
                  >
                    Projects
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection('journey')}
                    className="transition-colors hover:text-[#f5f0eb] cursor-pointer"
                  >
                    Experience
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="transition-colors hover:text-[#f5f0eb] cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#78716c]">
                Find me
              </div>
              <ul className="mt-3 space-y-2 text-xs text-[#a8a199]">
                {portfolioData.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-[#f5f0eb]"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-white/[0.06] pt-6 font-mono-code text-[11px] text-[#78716c]">
            <span>
              © {new Date().getFullYear()} {portfolioData.fullName}
            </span>
            <span>Interactive 3D Portfolio</span>
          </div>
        </div>
      </footer>
    </>
  );
}

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  useEffect(() => {
    if (!open) {
      setSending(false);
      setSent(false);
      setErrorMsg(null);
    }
  }, [open]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked by browser policy
    }
  };

  const mailtoFallbackHref = `mailto:${portfolioData.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;

    if (honeypot) {
      setSent(true);
      return;
    }

    const accessKey = portfolioData.web3formsAccessKey.trim();
    const customEndpoint = portfolioData.contactFormEndpoint.trim();

    if (!accessKey && !customEndpoint) {
      window.location.href = mailtoFallbackHref;
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
      window.setTimeout(() => {
        setSent(false);
        onClose();
      }, 2200);
      return;
    }

    setSending(true);
    setErrorMsg(null);

    try {
      const targetUrl = accessKey ? 'https://api.web3forms.com/submit' : customEndpoint;
      const payload = accessKey
        ? {
            access_key: accessKey,
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            subject: `Portfolio Inquiry from ${name.trim()}`,
            from_name: name.trim(),
            replyto: email.trim(),
            botcheck: false,
          }
        : {
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            _subject: `Portfolio Inquiry from ${name.trim()}`,
            _replyto: email.trim(),
          };

      const response = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isSuccess =
        response.ok &&
        (data?.success === true || data?.success === 'true' || data?.success === undefined);

      if (!isSuccess) {
        throw new Error(
          data?.message || 'Could not send message right now. Please try again.'
        );
      }

      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
      window.setTimeout(() => {
        setSent(false);
        onClose();
      }, 2200);
    } catch {
      setErrorMsg(
        'Could not reach the mail service right now. Use your email app below to send directly.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#161412] p-6 shadow-2xl animate-room-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute right-4 top-4 rounded-full p-1.5 text-[#9a938b] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#e87a24]">
          Get in touch
        </div>
        <h3 className="mt-1 text-2xl font-semibold text-[#f5f0eb]">Start a conversation</h3>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#11100f] px-3.5 py-2.5">
            <div className="flex items-center gap-2.5 text-xs text-[#d6cfc7]">
              <Mail className="h-4 w-4 text-[#e87a24]" />
              <span>{portfolioData.email}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 rounded-md bg-white/[0.06] px-2.5 py-1 font-mono-code text-[10px] text-[#f5f0eb] transition-colors hover:bg-white/15 cursor-pointer"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#11100f] px-3.5 py-2 text-xs text-[#d6cfc7]">
            <Phone className="h-4 w-4 text-[#e87a24]" />
            <span>{portfolioData.phone}</span>
          </div>
        </div>

        {sent ? (
          <div className="my-8 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
            <Check className="mx-auto h-7 w-7 text-emerald-400" />
            <div className="mt-2 text-sm font-semibold text-[#f5f0eb]">Message sent!</div>
            <p className="mt-1 text-xs text-[#9a938b]">
              Thanks for reaching out — your message has been forwarded to {portfolioData.email}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />
            <div>
              <label className="mb-1 block text-xs font-medium text-[#9a938b]">Name</label>
              <input
                type="text"
                required
                disabled={sending}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full rounded-xl border border-white/10 bg-[#11100f] px-3.5 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#57534e] focus:border-[#e87a24] focus:outline-none disabled:opacity-60"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#9a938b]">Email</label>
              <input
                type="email"
                required
                disabled={sending}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full rounded-xl border border-white/10 bg-[#11100f] px-3.5 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#57534e] focus:border-[#e87a24] focus:outline-none disabled:opacity-60"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#9a938b]">
                Project details
              </label>
              <textarea
                rows={3}
                required
                disabled={sending}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about what you're building..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#11100f] px-3.5 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#57534e] focus:border-[#e87a24] focus:outline-none disabled:opacity-60"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200">
                <p>{errorMsg}</p>
                <a
                  href={mailtoFallbackHref}
                  className="mt-1.5 inline-block font-medium text-[#fbbf24] underline hover:text-white"
                >
                  Send via your email app instead →
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={sending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e87a24] py-2.5 text-sm font-semibold text-[#11100f] transition-colors hover:bg-[#f59e0b] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{sending ? 'Sending...' : 'Send message'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
