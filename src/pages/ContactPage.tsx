import React, { useEffect, useRef, useState } from 'react';
import { Check, Loader2, Send } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { studioData } from '../data/studioData';
import { useTheme } from '../context/ThemeContext';
import { prefersReducedMotion } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';
import { Magnet } from '../components/reactbits/Magnet';
import { CalBookingPanel, preloadCalEmbed } from '../components/CalBookingSection';

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';
type ContactTab = 'brief' | 'call';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const { isDevMode } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();
  const calLink = (import.meta.env.VITE_CAL_LINK || '').trim();
  const hasCal = Boolean(calLink);

  const initialTab: ContactTab =
    hasCal && searchParams.get('tab') === 'call' ? 'call' : 'brief';

  const [activeTab, setActiveTab] = useState<ContactTab>(initialTab);
  const [hasOpenedCallTab, setHasOpenedCallTab] = useState<boolean>(initialTab === 'call');
  const briefTabRef = useRef<HTMLButtonElement>(null);
  const callTabRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const tabContentInnerRef = useRef<HTMLDivElement>(null);
  const [panelHeight, setPanelHeight] = useState<number | undefined>(undefined);
  const reducedMotion = prefersReducedMotion();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const errorColor = isDevMode ? '#F87171' : '#B91C1C';

  // Sync tab if URL ?tab=call changes
  useEffect(() => {
    if (!hasCal) return;
    if (searchParams.get('tab') === 'call') {
      setActiveTab('call');
      setHasOpenedCallTab(true);
    }
  }, [hasCal, searchParams]);

  // Preload Cal.com embed when browser is idle so tab switching is instant
  useEffect(() => {
    if (!hasCal) return;
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => {
        void preloadCalEmbed();
      }, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(() => {
      void preloadCalEmbed();
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [hasCal]);

  // Smoothly animate card content height to match the active tab panel
  useEffect(() => {
    const inner = tabContentInnerRef.current;
    if (!inner) return;
    const update = () => {
      const h = inner.offsetHeight;
      if (h > 0) setPanelHeight(h);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [activeTab, hasOpenedCallTab]);

  const selectTab = (tab: ContactTab, scrollToCard = false) => {
    if (!hasCal && tab === 'call') return;
    setActiveTab(tab);
    if (tab === 'call') {
      setHasOpenedCallTab(true);
      setSearchParams({ tab: 'call' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
    if (scrollToCard && cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!hasCal) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next: ContactTab = activeTab === 'brief' ? 'call' : 'brief';
      selectTab(next);
      (next === 'brief' ? briefTabRef.current : callTabRef.current)?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectTab('brief');
      briefTabRef.current?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      selectTab('call');
      callTabRef.current?.focus();
    }
  };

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
          ? `${err.message.replace(/\.?$/, '.')} You can also email us directly below.`
          : 'Something went wrong sending your brief. Please email us directly below.'
      );
    }
  };

  return (
    <div className="pt-28 sm:pt-36 pb-24">
      <div className="container-rash grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Intro + Direct Email + Quick Tab Switch */}
        <div className="lg:col-span-4 flex flex-col gap-8">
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

            {hasCal && (
              <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--fg-muted)' }}>
                Prefer a call?{' '}
                <button
                  type="button"
                  onClick={() => selectTab('call', true)}
                  data-cursor="pointer"
                  className="font-medium underline underline-offset-4 hover:opacity-75 transition-opacity"
                  style={{ color: 'var(--fg)' }}
                >
                  Book a 30-minute intro call
                </button>
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Single Card with Segmented Tablist (Send a brief / Book a call) */}
        <div ref={cardRef} className="lg:col-span-8">
          <div
            className="rounded-[24px] border p-6 sm:p-8 flex flex-col gap-6"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border)',
            }}
          >
            {hasCal ? (
              <div className="pb-5 border-b" style={{ borderColor: 'var(--border)' }}>
                <div
                  role="tablist"
                  aria-label="Contact options"
                  className="w-full sm:w-auto inline-grid grid-cols-2 sm:inline-flex items-center rounded-full border p-1 gap-1"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg)',
                  }}
                >
                  <button
                    ref={briefTabRef}
                    id="tab-brief"
                    role="tab"
                    type="button"
                    aria-selected={activeTab === 'brief'}
                    aria-controls="panel-brief"
                    tabIndex={activeTab === 'brief' ? 0 : -1}
                    onClick={() => selectTab('brief')}
                    onKeyDown={handleTabKeyDown}
                    data-cursor="pointer"
                    className="rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-mono-label uppercase transition-colors text-center"
                    style={{
                      backgroundColor: activeTab === 'brief' ? 'var(--accent)' : 'transparent',
                      color: activeTab === 'brief' ? 'var(--accent-fg)' : 'var(--fg-muted)',
                    }}
                  >
                    Send a brief
                  </button>
                  <button
                    ref={callTabRef}
                    id="tab-call"
                    role="tab"
                    type="button"
                    aria-selected={activeTab === 'call'}
                    aria-controls="panel-call"
                    tabIndex={activeTab === 'call' ? 0 : -1}
                    onClick={() => selectTab('call')}
                    onMouseEnter={() => void preloadCalEmbed()}
                    onFocus={() => void preloadCalEmbed()}
                    onKeyDown={handleTabKeyDown}
                    data-cursor="pointer"
                    className="rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-mono-label uppercase transition-colors text-center"
                    style={{
                      backgroundColor: activeTab === 'call' ? 'var(--accent)' : 'transparent',
                      color: activeTab === 'call' ? 'var(--accent-fg)' : 'var(--fg-muted)',
                    }}
                  >
                    Book a call
                  </button>
                </div>
              </div>
            ) : (
              <div className="pb-4 border-b" style={{ borderColor: 'var(--border)' }}>
                <span className="font-mono-label text-xs uppercase" style={{ color: 'var(--fg-muted)' }}>
                  Send a brief
                </span>
              </div>
            )}

            {/* Height-animated tab content wrapper matching the active panel's exact height */}
            <div
              className="overflow-hidden"
              style={{
                height: panelHeight !== undefined ? `${panelHeight}px` : undefined,
                transition: reducedMotion
                  ? 'none'
                  : 'height 250ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <div ref={tabContentInnerRef}>
                {/* Panel 1: Send a brief */}
                <div
                  id="panel-brief"
                  role="tabpanel"
                  aria-labelledby={hasCal ? 'tab-brief' : undefined}
                  hidden={hasCal && activeTab !== 'brief'}
                >
                {status === 'success' ? (
                  <div className="py-6 sm:py-10">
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
                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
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

                {/* Panel 2: Book a call (only mounted after first need; hidden when inactive) */}
                {hasCal && (
                  <div
                    id="panel-call"
                    role="tabpanel"
                    aria-labelledby="tab-call"
                    hidden={activeTab !== 'call'}
                  >
                    {hasOpenedCallTab && <CalBookingPanel calLink={calLink} />}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
