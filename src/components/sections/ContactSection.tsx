import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { SITE_DATA } from '../../data';
import { HudCard } from '../ui/HudCard';
import { SectionHeader } from '../ui/SectionHeader';
import { MagneticButton } from '../ui/MagneticButton';
import { FillBadge } from '../ui/FillPlaceholder';

export const ContactSection: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Contact from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${SITE_DATA.contact.email}?subject=${subject}&body=${body}`;
    setSubmittedNotice(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_DATA.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted context; mailto remains available
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 bg-gradient-to-b from-[#0b0d11]/85 via-[#07080a]/88 to-[#07080a]/96 py-20 text-[#e8e8e8] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code={SITE_DATA.sections.contact.code}
          title={SITE_DATA.sections.contact.title}
          coords="SIGNAL BEACON // 10"
          stamp="OPEN UPLINK"
          subtitle="Open for robotics projects, software internships, event hosting, and technical collaborations."
        />

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-6 lg:grid-cols-12"
        >
          {/* Contact Form */}
          <HudCard className="p-6 sm:p-8 lg:col-span-7" featured disableTilt>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-[#ffc400]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-[#2d3640] bg-[#07080a]/90 px-4 py-2.5 text-sm text-[#e8e8e8] placeholder-[#5a7a99] transition-colors focus:border-[#ffc400] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-[#ffc400]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-[#2d3640] bg-[#07080a]/90 px-4 py-2.5 text-sm text-[#e8e8e8] placeholder-[#5a7a99] transition-colors focus:border-[#ffc400] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-[#ffc400]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, internship, or event..."
                  className="w-full resize-y border border-[#2d3640] bg-[#07080a]/90 px-4 py-3 text-sm text-[#e8e8e8] placeholder-[#5a7a99] transition-colors focus:border-[#ffc400] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <MagneticButton type="submit" variant="primary">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Email Client</span>
                </MagneticButton>

                {submittedNotice && (
                  <span className="font-mono text-xs text-[#ffc400]">
                    Opening your default mail app...
                  </span>
                )}
              </div>
            </form>
          </HudCard>

          {/* Direct Links & Location */}
          <HudCard className="p-6 sm:p-8 lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-[#5a7a99]">
                    Direct Channels
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-[#e8e8e8]">
                    Connect with {SITE_DATA.identity.shortName}
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 border border-[#2d3640] bg-[#07080a]/85 px-4 py-3">
                    <a
                      href={`mailto:${SITE_DATA.contact.email}`}
                      className="flex min-w-0 items-center gap-2.5 text-sm text-[#e8e8e8] hover:text-[#ffc400]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#ffc400]" aria-hidden="true" />
                      <span className="truncate">{SITE_DATA.contact.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#2d3640] bg-[#14181d] text-[#e8e8e8] transition-colors hover:border-[#ffc400] hover:bg-[#ffc400] hover:text-[#07080a]"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>

                  <a
                    href={SITE_DATA.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[#2d3640] bg-[#07080a]/85 px-4 py-3 text-sm text-[#e8e8e8] transition-colors hover:border-[#ffc400] hover:text-[#ffc400]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-[#5a7a99]" aria-hidden="true" />
                      <span>LinkedIn Profile</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#5a7a99]" aria-hidden="true" />
                  </a>

                  <a
                    href={SITE_DATA.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[#2d3640] bg-[#07080a]/85 px-4 py-3 text-sm text-[#e8e8e8] transition-colors hover:border-[#ffc400] hover:text-[#ffc400]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-[#ffc400]" aria-hidden="true" />
                      <span>GitHub (@shuvosnow10)</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#5a7a99]" aria-hidden="true" />
                  </a>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <FillBadge text={`Facebook: ${SITE_DATA.contact.facebook}`} />
                    <FillBadge text={`Instagram: ${SITE_DATA.contact.instagram}`} />
                  </div>
                </div>
              </div>

              <div className="border-t border-[#2d3640] pt-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9ba8b5]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#ffc400]" aria-hidden="true" />
                  <span>{SITE_DATA.contact.location}</span>
                </div>
              </div>
            </div>
          </HudCard>
        </motion.div>
      </div>
    </section>
  );
};
