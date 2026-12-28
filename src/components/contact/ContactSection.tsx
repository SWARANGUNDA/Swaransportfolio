import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  MapPin,
  Clock,
  FileDown,
  AlertCircle,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { portfolioData } from '../../data/portfolioData';
import {
  submitContactMessage,
  validateContactPayload,
  ContactValidationErrors,
  MAX_NAME_LENGTH,
  MAX_MESSAGE_LENGTH,
} from '../../services/contactService';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const { contact, availability } = portfolioData.personal;
  const { contactEnabled, resumeEnabled } = portfolioData.site;

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Internship / Engineering Opportunity');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validation = validateContactPayload({ name, email, subject, message, honeypot });
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    setSubmitState('idle');

    const result = await submitContactMessage({ name, email, subject, message, honeypot });
    setSubmitting(false);

    if (result.ok) {
      setSubmitState('success');
      setName('');
      setEmail('');
      setMessage('');
    } else {
      setSubmitState('error');
      setSubmitError(result.error || 'Message could not be sent.');
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 bg-dark-950/70">
      <div className="section-divider absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <SectionHeading
          number="06"
          category="GET IN TOUCH"
          title="Let's build something meaningful."
          subtitle="I'm currently open to AI/ML internships, software engineering internships and research collaborations. Feel free to reach out to discuss an opportunity or project."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 rounded-2xl bg-dark-900 border border-white/10 p-6 sm:p-8 space-y-5">
            {availability.isAvailable && (
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/30 font-mono text-xs text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{availability.status}</span>
              </span>
            )}

            <div className="p-4 rounded-xl bg-dark-950 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a
                  href={`mailto:${contact.email}`}
                  className="font-mono text-xs sm:text-sm text-white hover:text-cyan-400 break-all sm:truncate transition-colors"
                >
                  {contact.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="self-start sm:self-center h-9 px-3 rounded-lg bg-dark-800 border border-white/10 text-xs font-mono text-slate-200 hover:text-white inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-dark-950 border border-white/10 hover:border-cyan-400/40 flex items-center justify-between text-slate-200 hover:text-white transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-cyan-400" />
                  <span>github.com/SWARANGUNDA</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-dark-950 border border-white/10 hover:border-cyan-400/40 flex items-center justify-between text-slate-200 hover:text-white transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-cyan-400" />
                  <span>linkedin.com/in/swarangunda023</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            {resumeEnabled && (
              <button
                type="button"
                onClick={onOpenResume}
                className="w-full h-11 rounded-xl bg-lime-brand text-dark-950 font-mono font-bold text-xs inline-flex items-center justify-center gap-2 hover:bg-lime-hover transition-colors cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                <span>View / Download Resume (PDF)</span>
              </button>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 font-mono text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>{contact.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>{contact.timezone}</span>
              </span>
            </div>
          </div>

          {/* Contact Form when backend endpoint is configured; intentional email-first experience otherwise */}
          <div className="lg:col-span-7 rounded-2xl bg-dark-900 border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6">
            {!contactEnabled ? (
              <div className="space-y-6">
                <div className="space-y-2.5">
                  <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-semibold block">
                    Direct Correspondence
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-tight">
                    Prefer a direct message?
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[58ch]">
                    Email is the fastest way to reach me regarding AI/ML internships, software engineering roles, campus placements, or research collaborations.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${contact.email}?subject=${encodeURIComponent('Internship / Project Inquiry')}`}
                    className="group h-12 px-6 rounded-xl bg-lime-brand text-dark-950 font-sans font-bold text-sm inline-flex items-center gap-2 hover:bg-lime-hover transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Email</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="h-12 px-5 rounded-xl bg-dark-800 border border-white/15 text-slate-100 font-mono text-xs inline-flex items-center gap-2 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-cyan-400" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 font-mono text-xs">
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 rounded-xl bg-dark-950 border border-white/10 hover:border-cyan-400/45 text-slate-200 hover:text-white inline-flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="w-4 h-4 text-cyan-400" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>

                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 rounded-xl bg-dark-950 border border-white/10 hover:border-cyan-400/45 text-slate-200 hover:text-white inline-flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="w-4 h-4 text-cyan-400" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>

                  {resumeEnabled && (
                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="px-4 py-3 rounded-xl bg-dark-950 border border-white/10 hover:border-lime-brand/50 text-slate-200 hover:text-lime-brand inline-flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FileDown className="w-4 h-4 text-lime-brand" />
                        <span>Download Resume</span>
                      </span>
                    </button>
                  )}
                </div>
              </div>
            ) : submitState === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                aria-live="polite"
                className="py-10 text-center space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-400/15 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="font-editorial text-2xl font-bold text-white">Message Sent</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Your message has been accepted by the delivery service. I&apos;ll reply as soon as I can.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitState('idle')}
                  className="h-10 px-5 rounded-xl bg-dark-800 border border-white/10 text-xs font-mono text-white hover:bg-dark-700 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h3 className="font-editorial text-xl font-bold text-white">Send a Message</h3>

                {/* Honeypot anti-spam field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Leave empty</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-slate-300 block">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      maxLength={MAX_NAME_LENGTH}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      className="w-full h-11 px-4 rounded-xl bg-dark-950 border border-white/15 text-sm text-white placeholder-slate-500 focus:border-cyan-400 transition-colors"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs text-rose-400 font-mono">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-mono text-slate-300 block">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      className="w-full h-11 px-4 rounded-xl bg-dark-950 border border-white/15 text-sm text-white placeholder-slate-500 focus:border-cyan-400 transition-colors"
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs text-rose-400 font-mono">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-mono text-slate-300 block">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-dark-950 border border-white/15 text-sm text-white placeholder-slate-500 focus:border-cyan-400 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <label htmlFor="contact-message" className="text-slate-300">
                      Message *
                    </label>
                    <span className="text-slate-400">
                      {message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={5}
                    maxLength={MAX_MESSAGE_LENGTH}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/15 text-sm text-white placeholder-slate-500 focus:border-cyan-400 transition-colors resize-none"
                    placeholder="Share role details, project context, or research questions..."
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-rose-400 font-mono">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitState === 'error' && submitError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs text-rose-300 flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    Or email {contact.email} directly
                  </a>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="h-11 px-6 rounded-xl bg-lime-brand text-dark-950 font-mono font-bold text-xs inline-flex items-center gap-2 hover:bg-lime-hover disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
