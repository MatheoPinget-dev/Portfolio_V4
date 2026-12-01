import { useRef, useState, type FormEvent } from 'react';
import { Award, Github, Linkedin, Mail } from 'lucide-react';
import { ArrowLinkLight } from '@/components/ui/ArrowLink';
import { BlurReveal } from '@/components/ui/BlurReveal';
import { RollingText } from '@/components/ui/RollingText';
import { usePortfolio } from '@/context/PortfolioContext';
import { PROFILE, SOCIALS } from '@/data/profile';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const { meta } = usePortfolio();
  const { contact } = meta.t;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) nextErrors.name = contact.errorName;
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = contact.errorEmail;
    }
    if (trimmedMessage.length < 10) nextErrors.message = contact.errorMessage;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);

    const subject = encodeURIComponent(`[Portfolio] Contact de ${trimmedName}`);
    const body = encodeURIComponent(
      `Nom : ${trimmedName}\nEmail : ${trimmedEmail}\n\n${trimmedMessage}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#FAF7F3] content-auto">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-between gap-10">
            <BlurReveal>
              <div className="space-y-4">
                <h2 className="text-5xl sm:text-6xl lg:text-[76px] font-semibold leading-none tracking-[-0.02em] text-[#111111]">
                  {contact.title}
                </h2>
                <p className="text-base sm:text-[18px] leading-[1.45] tracking-[-0.02em] text-[#111111]/80 max-w-md">
                  {contact.description}
                </p>
                <div className="pt-2">
                  <ArrowLinkLight
                    label={contact.bookCall}
                    href={PROFILE.calendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                </div>
              </div>
            </BlurReveal>

            <BlurReveal delay={100}>
              <div className="flex flex-wrap items-center gap-3">
                {SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#111111]/[0.07] text-[#111111] hover:bg-[#111111] hover:text-[#FAF7F3] hover:-translate-y-0.5 transition-[background-color,color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                  >
                    {social.icon === 'github' ? (
                      <Github size={18} aria-hidden="true" />
                    ) : (
                      <Linkedin size={18} aria-hidden="true" />
                    )}
                  </a>
                ))}
                <a
                  href={PROFILE.credlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Credly Certifications"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#111111]/[0.07] text-[#111111] hover:bg-[#111111] hover:text-[#FAF7F3] hover:-translate-y-0.5 transition-[background-color,color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                >
                  <Award size={18} aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label={`Email ${PROFILE.email}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#111111]/[0.07] text-[#111111] hover:bg-[#111111] hover:text-[#FAF7F3] hover:-translate-y-0.5 transition-[background-color,color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                >
                  <Mail size={18} aria-hidden="true" />
                </a>
              </div>
            </BlurReveal>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <BlurReveal delay={120}>
              <form
                noValidate
                onSubmit={handleSubmit}
                className="bg-[#111111] text-[#FAF7F3] rounded-[20px] p-6 sm:p-9 space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[15px] font-normal tracking-[-0.02em] text-[#FAF7F3] mb-2"
                  >
                    {contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    ref={nameRef}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={contact.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full h-11 px-3.5 rounded-[10px] bg-[#FAF7F3]/[0.07] border border-[#FAF7F3]/15 text-sm text-[#FAF7F3] placeholder:text-[#FAF7F3]/40 focus:outline-none focus:border-[#FAF7F3]/60 focus:ring-2 focus:ring-[#FAF7F3]/30"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#FAF7F3]/85" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[15px] font-normal tracking-[-0.02em] text-[#FAF7F3] mb-2"
                  >
                    {contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    ref={emailRef}
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={contact.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className="w-full h-11 px-3.5 rounded-[10px] bg-[#FAF7F3]/[0.07] border border-[#FAF7F3]/15 text-sm text-[#FAF7F3] placeholder:text-[#FAF7F3]/40 focus:outline-none focus:border-[#FAF7F3]/60 focus:ring-2 focus:ring-[#FAF7F3]/30"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#FAF7F3]/85" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-project"
                    className="block text-[15px] font-normal tracking-[-0.02em] text-[#FAF7F3] mb-2"
                  >
                    {contact.projectLabel}
                  </label>
                  <textarea
                    id="contact-project"
                    ref={messageRef}
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={contact.projectPlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="w-full p-3.5 rounded-[10px] bg-[#FAF7F3]/[0.07] border border-[#FAF7F3]/15 text-sm text-[#FAF7F3] placeholder:text-[#FAF7F3]/40 focus:outline-none focus:border-[#FAF7F3]/60 focus:ring-2 focus:ring-[#FAF7F3]/30 resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#FAF7F3]/85" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group w-full min-h-[46px] rounded-[10px] bg-[#FAF7F3] text-[#111111] text-[15px] font-medium hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] flex items-center justify-center"
                >
                  <RollingText text={contact.submit} />
                </button>

                {submitted && (
                  <p aria-live="polite" className="text-xs text-[#FAF7F3]/80 text-center">
                    {contact.sentNotice}
                  </p>
                )}
              </form>
            </BlurReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
