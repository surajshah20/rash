import React, { useState } from 'react';
import { Check, Send } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { Magnet } from '../components/reactbits/Magnet';

export const ContactPage: React.FC = () => {
  const { isDevMode } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState(studioData.contact.budgets[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and a quick note about the project.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="pt-28 sm:pt-36 pb-24">
      <div className="container-rash grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <span
            className="font-mono-label text-xs uppercase block mb-3"
            style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
          >
            {isDevMode ? '// contact.dispatch()' : 'Contact'}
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

          <div className="mt-10 pt-8 border-t flex flex-col gap-3" style={{ borderColor: 'var(--border)' }}>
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

        <div className="lg:col-span-7">
          {submitted ? (
            <div
              className="rounded-[24px] border p-8 sm:p-12"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--color-lime)',
              }}
            >
              <div
                className="h-12 w-12 rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: 'var(--color-lime)', color: 'var(--color-ink)' }}
              >
                <Check size={22} />
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight mb-2">
                Message received.
              </h2>
              <p className="text-base mb-6" style={{ color: 'var(--fg-muted)' }}>
                Thanks, {name}. We&apos;ve logged your inquiry ({budget}) and will follow up at {email} shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="rounded-full border px-5 py-2.5 text-sm font-medium"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                Send another note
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="rash-name" className="font-mono-label text-xs uppercase block mb-2">
                    Name
                  </label>
                  <input
                    id="rash-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    required
                    className="w-full rounded-2xl border bg-transparent px-4 py-3 text-base"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
                <div>
                  <label htmlFor="rash-email" className="font-mono-label text-xs uppercase block mb-2">
                    Email
                  </label>
                  <input
                    id="rash-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    className="w-full rounded-2xl border bg-transparent px-4 py-3 text-base"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
              </div>

              <div>
                <span className="font-mono-label text-xs uppercase block mb-2">
                  Budget Range
                </span>
                <div className="flex flex-wrap gap-2">
                  {studioData.contact.budgets.map((option) => {
                    const active = budget === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setBudget(option)}
                        aria-pressed={active}
                        className="rounded-full border px-4 py-2 text-xs sm:text-sm font-mono-label transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--color-lime)' : 'transparent',
                          color: active ? 'var(--color-ink)' : 'var(--fg)',
                          borderColor: active ? 'var(--color-lime)' : 'var(--border-strong)',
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
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What are we designing and building together?"
                  required
                  className="w-full rounded-2xl border bg-transparent px-4 py-3 text-base resize-y"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-500">
                  {error}
                </p>
              )}

              <div>
                <Magnet padding={30} magnetStrength={4}>
                  <button
                    type="submit"
                    data-cursor="pointer"
                    className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold transition-transform active:scale-95"
                    style={{
                      backgroundColor: 'var(--color-lime)',
                      color: 'var(--color-ink)',
                    }}
                  >
                    Send Inquiry
                    <Send size={16} />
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
