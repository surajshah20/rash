import React, { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { RASH_LINKEDIN_URL, STUDIO_EMAIL, studioData } from '../data/studioData';
import { useTheme } from '../context/ThemeContext';
import { SplitText } from '../components/reactbits/SplitText';
import { Magnet } from '../components/reactbits/Magnet';
import { CalBookingPanel } from '../components/CalBookingSection';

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
  const [cardMinHeight, setCardMinHeight] = useState<number | undefined>(undefined);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [timeline, setTimeline] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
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

  // Keep card min-height locked to the taller of the two states at the current breakpoint
  useEffect(() => {
    const inner = tabContentInnerRef.current;
    if (!inner) return;
    const measure = () => {
      const h = inner.offsetHeight;
      if (h > 0) {
        setCardMinHeight((prev) => (prev === undefined ? h : Math.max(prev, h)));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(inner);
    const onResize = () => setCardMinHeight(undefined);
    window.addEventListener('resize', onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [activeTab, hasOpenedCallTab, status]);

  const selectTab = (tab: ContactTab, scrollOnMobile = false) => {
    if (!hasCal && tab === 'call') return;
    setActiveTab(tab);
    if (tab === 'call') {
      setHasOpenedCallTab(true);
      setSearchParams({ tab: 'call' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
    if (scrollOnMobile && window.innerWidth < 1024 && cardRef.current) {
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

  const toggleNeed = (option: string) => {
    setSelectedNeeds((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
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

  const resetForm = () => {
    setStatus('idle');
    setName('');
    setEmail('');
    setSelectedNeeds([]);
    setTimeline('');
    setBudget('');
    setMessage('');
    setFieldErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot filled: silently pretend success and don't send
    if (botcheck.trim()) {
      setStatus('success');
      return;
    }

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      if (errors.name) {
        nameInputRef.current?.focus();
      } else if (errors.email) {
        emailInputRef.current?.focus();
      } else if (errors.message) {
        messageInputRef.current?.focus();
      }
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    const needsValue = selectedNeeds.length > 0 ? selectedNeeds.join(', ') : 'Not specified';
    const timelineValue = timeline || 'Not specified';
    const budgetValue = budget || 'Not specified';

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
          needs: needsValue,
          timeline: timelineValue,
          budget: budgetValue,
          message: `Needs: ${needsValue}\nTimeline: ${timelineValue}\nBudget: ${budgetValue}\n\n${message.trim()}`,
          botcheck: '',
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error('Unable to send your message.');
      }

      setStatus('success');
      setFieldErrors({});
    } catch {
      setStatus('error');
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
              href={`mailto:${STUDIO_EMAIL}`}
              data-cursor="pointer"
              className="font-display text-2xl font-bold hover:underline"
            >
              {STUDIO_EMAIL}
            </a>
            <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>
              or find us on{' '}
              <a
                href={RASH_LINKEDIN_URL}
                target="_blank"
                rel="noopener"
                data-cursor="pointer"
                className="underline underline-offset-4 hover:opacity-75 transition-opacity"
                style={{ color: 'var(--fg)' }}
              >
                LinkedIn ↗
              </a>
            </p>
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
                  className="font-medium underline underline-offset-4 hover:opacity-75 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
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
                    className="rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-mono-label uppercase transition-colors text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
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
                    onKeyDown={handleTabKeyDown}
                    data-cursor="pointer"
                    className="rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-mono-label uppercase transition-colors text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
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

            <div
              style={{
                minHeight: cardMinHeight !== undefined ? `${cardMinHeight}px` : undefined,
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
                    <div className="py-8 sm:py-12">
                      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                        Thanks, we&apos;ve got it.
                      </h2>
                      <p className="text-base sm:text-lg mb-6 max-w-md" style={{ color: 'var(--fg-muted)' }}>
                        We&apos;ll reply within 1–2 business days at the email you gave us.
                      </p>
                      <button
                        type="button"
                        onClick={resetForm}
                        data-cursor="pointer"
                        className="text-sm font-medium underline underline-offset-4 hover:opacity-75 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                        style={{ color: 'var(--fg)' }}
                      >
                        Send another
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                      {/* Honeypot field */}
                      <input
                        type="text"
                        name="botcheck"
                        value={botcheck}
                        onChange={(e) => setBotcheck(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="sr-only"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="rash-name" className="font-mono-label text-xs uppercase block mb-2">
                            Name
                          </label>
                          <input
                            ref={nameInputRef}
                            id="rash-name"
                            name="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Alex Rivera"
                            required
                            aria-invalid={Boolean(fieldErrors.name)}
                            aria-describedby={fieldErrors.name ? 'rash-name-error' : undefined}
                            className="w-full rounded-2xl border bg-transparent px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                            style={{ borderColor: fieldErrors.name ? errorColor : 'var(--border-strong)' }}
                          />
                          {fieldErrors.name && (
                            <p id="rash-name-error" role="alert" className="mt-1.5 text-sm font-medium" style={{ color: errorColor }}>
                              {fieldErrors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="rash-email" className="font-mono-label text-xs uppercase block mb-2">
                            Email
                          </label>
                          <input
                            ref={emailInputRef}
                            id="rash-email"
                            name="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            required
                            aria-invalid={Boolean(fieldErrors.email)}
                            aria-describedby={fieldErrors.email ? 'rash-email-error' : undefined}
                            className="w-full rounded-2xl border bg-transparent px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                            style={{ borderColor: fieldErrors.email ? errorColor : 'var(--border-strong)' }}
                          />
                          {fieldErrors.email && (
                            <p id="rash-email-error" role="alert" className="mt-1.5 text-sm font-medium" style={{ color: errorColor }}>
                              {fieldErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* What do you need? (multi-select) */}
                      <div>
                        <span className="font-mono-label text-xs uppercase block mb-2">
                          What do you need? <span style={{ color: 'var(--fg-muted)' }}>(Optional)</span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {studioData.contact.needs.map((option) => {
                            const active = selectedNeeds.includes(option);
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => toggleNeed(option)}
                                aria-pressed={active}
                                className="rounded-full border px-4 py-2 text-xs sm:text-sm font-mono-label transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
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

                      {/* Timeline (single-select) */}
                      <div>
                        <span className="font-mono-label text-xs uppercase block mb-2">
                          Timeline <span style={{ color: 'var(--fg-muted)' }}>(Optional)</span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {studioData.contact.timelines.map((option) => {
                            const active = timeline === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setTimeline(active ? '' : option)}
                                aria-pressed={active}
                                className="rounded-full border px-4 py-2 text-xs sm:text-sm font-mono-label transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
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

                      {/* Budget Range (single-select) */}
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
                                className="rounded-full border px-4 py-2 text-xs sm:text-sm font-mono-label transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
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
                          ref={messageInputRef}
                          id="rash-message"
                          name="message"
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="What are we designing and building together? (min 20 characters)"
                          required
                          minLength={20}
                          aria-invalid={Boolean(fieldErrors.message)}
                          aria-describedby={fieldErrors.message ? 'rash-message-error' : undefined}
                          className="w-full rounded-2xl border bg-transparent px-4 py-3 text-base resize-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                          style={{ borderColor: fieldErrors.message ? errorColor : 'var(--border-strong)' }}
                        />
                        {fieldErrors.message && (
                          <p id="rash-message-error" role="alert" className="mt-1.5 text-sm font-medium" style={{ color: errorColor }}>
                            {fieldErrors.message}
                          </p>
                        )}
                      </div>

                      {status === 'error' && (
                        <p role="alert" className="text-sm font-medium" style={{ color: errorColor }}>
                          Something went wrong. Email us directly at{' '}
                          <a
                            href={`mailto:${STUDIO_EMAIL}`}
                            className="underline underline-offset-4"
                            style={{ color: errorColor }}
                          >
                            {STUDIO_EMAIL}
                          </a>
                          .
                        </p>
                      )}

                      <div>
                        <Magnet padding={30} magnetStrength={4}>
                          <button
                            type="submit"
                            disabled={status === 'sending'}
                            data-cursor="pointer"
                            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold transition-transform active:scale-95 disabled:opacity-65 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
                            style={{
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-fg)',
                            }}
                          >
                            {status === 'sending' ? (
                              'Sending\u2026'
                            ) : (
                              <>
                                Send Inquiry
                                <Send size={16} aria-hidden="true" />
                              </>
                            )}
                          </button>
                        </Magnet>
                      </div>
                    </form>
                  )}
                </div>

                {/* Panel 2: Book a call (only mounted after first open) */}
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
