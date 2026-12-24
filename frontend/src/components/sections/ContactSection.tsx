import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, Check, CheckCircle2, Copy, ExternalLink, Loader2, Send } from 'lucide-react';
import { MagneticWrap } from '@/components/common/MagneticButton';
import { useToast } from '@/components/common/Toast';
import { PLACEHOLDER_LINKS, profile } from '@/data/profile';

interface FormValues {
  name: string;
  email: string;
  message: string;
  website: string; // Honeypot
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }
  return errors;
}

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const { showToast } = useToast();

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleChange = (field: keyof FormValues) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const val = e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    if (field !== 'website' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silent honeypot check
    if (values.website.trim().length > 0) {
      setStatus('success');
      setValues({ name: '', email: '', message: '', website: '' });
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const apiBase = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, '') ?? '';
    const endpoint = `${apiBase}/api/contact`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          website: values.website,
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus('success');
      setValues({ name: '', email: '', message: '', website: '' });
    } catch {
      setStatus('error');
      setErrorMessage(
        'Could not reach the message server right now. You can send an email directly instead.',
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      showToast('Email copied to clipboard');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(profile.email, 'info');
    }
  };

  const mailtoFallbackHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${values.name.trim() || 'Visitor'}`,
  )}&body=${encodeURIComponent(values.message.trim())}`;

  return (
    <section id="contact" className="py-14 md:py-20">
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-2xl bg-gradient-to-r from-[#22d3ee]/15 via-[#8b5cf6]/15 to-[#22d3ee]/15 blur-2xl"
        />

        <div className="glass-card relative rounded-xl p-6 md:p-10">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left: Form */}
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-2">
                <h2 className="font-display text-[28px] font-bold leading-[36px] tracking-[-0.015em] text-[var(--text-main)] md:text-[36px] md:leading-[44px]">
                  Let&apos;s work together
                </h2>
                <p className="text-base leading-6 text-[var(--text-muted)]">
                  I&apos;m open to data analyst, data science and internship opportunities.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Hidden Honeypot Field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={handleChange('website')}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-[var(--text-muted)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-[var(--border-subtle)] px-4 py-2.5 text-sm text-[var(--text-main)] outline-none transition-all focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[#22d3ee]/20"
                    style={{ backgroundColor: 'var(--input-bg)' }}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1 font-mono text-[11px] text-rose-500 dark:text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-[var(--text-muted)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-[var(--border-subtle)] px-4 py-2.5 text-sm text-[var(--text-main)] outline-none transition-all focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[#22d3ee]/20"
                    style={{ backgroundColor: 'var(--input-bg)' }}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1 font-mono text-[11px] text-rose-500 dark:text-rose-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-[var(--text-muted)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={handleChange('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell me about your role or project..."
                    className="w-full rounded-lg border border-[var(--border-subtle)] px-4 py-2.5 text-sm text-[var(--text-main)] outline-none transition-all focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[#22d3ee]/20"
                    style={{ backgroundColor: 'var(--input-bg)' }}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1 font-mono text-[11px] text-rose-500 dark:text-rose-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <MagneticWrap>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary-glow inline-flex items-center gap-2 rounded-lg px-6 py-3 font-mono text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </MagneticWrap>

                {status === 'success' && (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-lg border border-[#22d3ee]/35 bg-[#22d3ee]/10 px-4 py-3 font-mono text-xs text-[var(--accent-primary-text)]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Thanks! Your message has been sent.</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="space-y-2 rounded-lg border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-[var(--text-main)]"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500 dark:text-rose-400" />
                      <span>{errorMessage}</span>
                    </div>
                    <a
                      href={mailtoFallbackHref}
                      className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--accent-primary-text)] hover:underline"
                    >
                      <span>Open in email client ({profile.email})</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </form>
            </div>

            {/* Right: Direct Contact */}
            <div className="space-y-6 border-[var(--border-glass)] lg:col-span-5 lg:border-l lg:pl-6">
              <div className="space-y-2">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-muted)]">
                  Direct Email
                </span>
                <div className="glass-card flex items-center justify-between gap-2 rounded-lg p-3">
                  <span className="truncate font-mono text-xs text-[var(--text-main)]">
                    {profile.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="shrink-0 rounded-md p-1.5 text-[var(--accent-primary-text)] transition-colors hover:bg-[#22d3ee]/15"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-muted)]">
                  Social Profiles
                </span>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={PLACEHOLDER_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card inline-flex items-center justify-between rounded-lg px-4 py-3 font-mono text-xs text-[var(--text-main)] hover:-translate-y-0.5 hover:text-[var(--accent-primary-text)]"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-4 w-4 text-[var(--accent-primary-text)]" />
                  </a>
                  <a
                    href={PLACEHOLDER_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card inline-flex items-center justify-between rounded-lg px-4 py-3 font-mono text-xs text-[var(--text-main)] hover:-translate-y-0.5 hover:text-[var(--accent-primary-text)]"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-4 w-4 text-[var(--accent-primary-text)]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
