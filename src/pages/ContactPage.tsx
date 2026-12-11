import React, { useState } from 'react';
import { Calendar, Check, ExternalLink, Loader2, Send } from 'lucide-react';
import { studioData } from '../data/studioData';
import { useTheme } from '../context/ThemeContext';
import { SplitText } from '../components/reactbits/SplitText';
import { Magnet } from '../components/reactbits/Magnet';

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const { isDevMode } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const bookingUrl =
    import.meta.env.VITE_BOOKING_URL || 'https://cal.com/rash-studio/30min';
  const errorColor = isDevMode ? '#F87171' : '#B91C1C';

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (!name.trim()) {
      errors.name = 'Please enter your name.';
    }
    if (!email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 20) {
      errors.message = 'Please share at least 20 characters about your project.';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Honeypot check: silently ignore bot submissions
    if (botcheck.trim()) {
      return;
    }

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus('error');
      setSubmitError(
        'Form delivery is not configured right now. Please email us directly instead.'
      );
      return;
    }

    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New inquiry from ${name.trim()} — RASH Studio`,
          from_name: 'RASH Studio Website',
          name: name.trim(),
          email: email.trim(),
          replyto: email.trim(),
          budget: budget || 'Not specified',
          message: message.trim(),
          botcheck: '',
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(data?.message || 'Unable to send your message.');
      }

      setStatus('success');
      setName('');
      setEmail('');
      setBudget('');
      setMessage('');
      setFieldErrors({});
    } catch (err) {
      setStatus('error');
      setSubmitError(
        err instanceof Error && err.message
          ? `${err.message} You can also email us directly below.`
          : 'Something went wrong sending your brief. Please email us directly below.'
      );
    }
  };

  return (
    <div className="pt-28 sm:pt-36 pb-24">
      <div className="container-rash grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Intro, Direct Email + Book a Call Path */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <span
              className="text-xs uppercase tracking-wider block mb-3"
              style={{ color: 'var(--fg-muted)' }}
            >
              Contact
            </span>
            <SplitText
              text="Let's build something sharp."
              as="h1"
              className="font-display text-5xl sm:text-6xl font-bold tracking-tight"
              triggerOnScroll={false}
            />
            <p className="mt-5 text-base sm:text-lg leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
              Tell us what you&apos;re shipping, your rough timeline, and where you need the most firepower. We reply within 1–2 business days.
            </p>
          </div>

          {/* Option 2: Book a 30-minute intro call */}
          <div
            className="rounded-[24px] border p-6 sm:p-8 flex flex-col gap-4"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-label text-xs uppercase" style={{ color: 'var(--fg-muted)' }}>
                Book a call
              </span>
              <Calendar size={16} style={{ color: 'var(--fg-muted)' }} aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
              Prefer to talk? Book a 30-minute intro call
            </h2>
            <p className="text-sm sm:text-base" style={{ color: 'var(--fg-muted)' }}>
              Video call on Google Meet
            </p>
            <div className="pt-2">
              <Magnet padding={24} magnetStrength={4}>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-semibold transition-transform hover:scale-[1.02]"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-fg)',
                  }}
                >
                  Book a 30-min call
                  <ExternalLink size={15} />
                </a>
              </Magnet>
            </div>
          </div>

          <div className="pt-6 border-t flex flex-col gap-2" style={{ borderColor: 'var(--border)' }}>
            <span className="font-mono-label text-xs uppercase" style={{ color: 'var(--fg-muted)' }}>
              Direct
            </span>
            <a
              href={`mailto:${studioData.brand.email}`}
              data-cursor="pointer"
              className="font-display text-2xl font-bold hover:underline"
            >
              {studioData.brand.email}
            </a>
            <span className="text-sm" style={{ color: 'var(--fg-muted)' }}>
              {studioData.brand.location}
            </span>
          </div>
        </div>

        {/* Right Column: Option 1 — Send a Brief Form */}
        <div className="lg:col-span-7">
          {status === 'success' ? (
            <div
              className="rounded-[24px] border p-8 sm:p-12"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--accent)',
              }}
            >
              <div
                className="h-12 w-12 rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
              >
                <Check size={22} />
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight mb-2">
                Thanks, we got it.
              </h2>
              <p className="text-base sm:text-lg mb-6" style={{ color: 'var(--fg-muted)' }}>
                Thanks, we got it. We&apos;ll reply within 1–2 business days.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="rounded-full border px-5 py-2.5 text-sm font-medium"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                Send another brief
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[24px] border p-6 sm:p-10 flex flex-col gap-6"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="flex items-center justify-between gap-2 pb-4 border-b" style={{ borderColor: 'var(--border)' }}>
                <span className="font-mono-label text-xs uppercase" style={{ color: 'var(--fg-muted)' }}>
                  Send a brief
                </span>
              </div>

              {/* Hidden honeypot field */}
              <input
                type="checkbox"
                name="botcheck"
                checked={Boolean(botcheck)}
                onChange={(e) => setBotcheck(e.target.checked ? '1' : '')}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="rash-name" className="font-mono-label text-xs uppercase block mb-2">
                    Name
                  </label>
                  <input
                    id="rash-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Alex Rivera"
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="w-full rounded-2xl border bg-transparent px-4 py-3 text-base"
                    style={{ borderColor: fieldErrors.name ? errorColor : 'var(--border-strong)' }}
                  />
                  {fieldErrors.name && (
                    <p role="alert" className="mt-1.5 text-sm font-medium" style={{ color: errorColor }}>
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="rash-email" className="font-mono-label text-xs uppercase block mb-2">
                    Email
                  </label>
                  <input
                    id="rash-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="w-full rounded-2xl border bg-transparent px-4 py-3 text-base"
                    style={{ borderColor: fieldErrors.email ? errorColor : 'var(--border-strong)' }}
                  />
                  {fieldErrors.email && (
                    <p role="alert" className="mt-1.5 text-sm font-medium" style={{ color: errorColor }}>
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <span className="font-mono-label text-xs uppercase block mb-2">
                  Budget Range <span style={{ color: 'var(--fg-muted)' }}>(Optional)</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {studioData.contact.budgets.map((option) => {
                    const active = budget === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setBudget(active ? '' : option)}
                        aria-pressed={active}
                        className="rounded-full border px-4 py-2 text-xs sm:text-sm font-mono-label transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'transparent',
                          color: active ? 'var(--accent-fg)' : 'var(--fg)',
                          borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                        }}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="rash-message" className="font-mono-label text-xs uppercase block mb-2">
                  Project Details
                </label>
                <textarea
                  id="rash-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="What are we designing and building together? (min 20 characters)"
                  required
                  minLength={20}
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="w-full rounded-2xl border bg-transparent px-4 py-3 text-base resize-y"
                  style={{ borderColor: fieldErrors.message ? errorColor : 'var(--border-strong)' }}
                />
                {fieldErrors.message && (
                  <p role="alert" className="mt-1.5 text-sm font-medium" style={{ color: errorColor }}>
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {status === 'error' && submitError && (
                <div
                  role="alert"
                  className="rounded-2xl border p-4 text-sm"
                  style={{ borderColor: errorColor, color: errorColor }}
                >
                  <p className="font-medium">{submitError}</p>
                  <a
                    href={`mailto:${studioData.brand.email}?subject=${encodeURIComponent('Project Inquiry — RASH Studio')}`}
                    className="mt-1 inline-block font-semibold underline underline-offset-4"
                    style={{ color: 'var(--fg)' }}
                  >
                    Email {studioData.brand.email}
                  </a>
                </div>
              )}

              <div>
                <Magnet padding={30} magnetStrength={4}>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    data-cursor="pointer"
                    className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold transition-transform active:scale-95 disabled:opacity-65 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-fg)',
                    }}
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Inquiry
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </Magnet>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
