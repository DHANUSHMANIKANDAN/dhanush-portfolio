import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeader } from './SectionHeader';
import { TiltCard3D } from './TiltCard3D';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please write a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    const bodyText = `Hi ${profile.name},\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\nEmail: ${form.email.trim()}`;
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;

    setStatus({
      type: 'mailto',
      message:
        'Your email app has been prompted with this pre-filled message. No form backend is configured, so please hit send in your email client (or copy the address directly).',
      mailtoUrl,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const fieldClasses = (field) =>
    `w-full rounded-xl border px-4 py-3 text-sm bg-[var(--bg-elevated)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] transition-colors focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-rose-500/80 focus:ring-rose-500/30'
        : 'border-[var(--border)] focus:border-[var(--accent)] focus:ring-[var(--accent-soft)]'
    }`;

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build"
          highlight="something great"
          description="Open to Full Stack, React, and Python Developer roles, internships, and collaborative projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <TiltCard3D maxTilt={4.5} className="rounded-3xl">
              <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 space-y-6 h-full">
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--fg)]">
                  Get in touch directly
                </h3>
                <p className="mt-2 text-sm text-[var(--fg-muted)] leading-relaxed">
                  Reach out via email, phone, or LinkedIn and GitHub. The
                  contact form validates your message and prepares an email in
                  your default mail client.
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/70 p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="icon-box-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                        Email
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-sm font-medium text-[var(--fg)] hover:text-[var(--accent)] truncate block transition-colors"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {profile.phone && (
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/70 p-4 flex items-center gap-3">
                    <span className="icon-box-secondary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                        Phone
                      </p>
                      <a
                        href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                        className="text-sm font-medium text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/70 p-4 flex items-center gap-3">
                  <span className="icon-box-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                      Location
                    </p>
                    <p className="text-sm font-medium text-[var(--fg)]">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <motion.a
                  href={`mailto:${profile.email}`}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label={`Email ${profile.email}`}
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Me</span>
                </motion.a>
                <motion.a
                  href={profile.social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label="Visit Dhanush M.'s LinkedIn profile"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[var(--accent)]" />
                  <span>LinkedIn</span>
                </motion.a>
                <motion.a
                  href={profile.social.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label="Visit Dhanush M.'s GitHub profile"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </motion.a>
              </div>
              </div>
            </TiltCard3D>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <TiltCard3D maxTilt={3} scale={1.005} className="rounded-3xl">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 space-y-5"
              >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    autoComplete="name"
                    className={fieldClasses('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={fieldClasses('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Opportunity, project inquiry, or hello"
                  className={fieldClasses('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-rose-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me a bit about the role, team, or project..."
                  className={`${fieldClasses('message')} resize-y min-h-[130px]`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-2xl border p-4 text-sm flex items-start gap-3 ${
                    status.type === 'error'
                      ? 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300'
                      : 'border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--fg)]'
                  }`}
                >
                  {status.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  ) : (
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]" />
                  )}
                  <div className="space-y-2">
                    <p>{status.message}</p>
                    {status.mailtoUrl && (
                      <a
                        href={status.mailtoUrl}
                        className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 text-[var(--accent)]"
                      >
                        <span>Open email draft again</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[var(--fg-subtle)]">
                  Uses your default email client — no data stored on a server.
                </p>
                <button
                  type="submit"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </div>
              </form>
            </TiltCard3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
