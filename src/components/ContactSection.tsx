import { FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface ContactSectionProps {
  onDownloadPdf: () => void;
  pdfDownloaded: boolean;
}

export function ContactSection({
  onDownloadPdf,
  pdfDownloaded,
}: ContactSectionProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFormNotice(null);

    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please enter your name, email address, and message.');
      return;
    }

    const subject = encodeURIComponent(
      `Internship Opportunity — From ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Hello Jeya Sheela,\n\n${trimmedMessage}\n\nBest regards,\n${trimmedName}\n${trimmedEmail}`
    );

    const mailtoLink = document.createElement('a');
    mailtoLink.href = `mailto:${RESUME_PROFILE.contact.email}?subject=${subject}&body=${body}`;
    mailtoLink.click();

    setFormNotice(
      `Prepared email draft to ${RESUME_PROFILE.contact.email}. You can also copy the email address directly.`
    );
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal-section border-t border-slate-200 bg-slate-50 py-16 sm:py-20 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-700">
          <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Contact</span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Get in Touch for Internships
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Open to software development internship opportunities where I can
              apply Python and Java fundamentals and learn from experienced
              engineering teams.
            </p>

            <div className="mt-7 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between gap-3 p-5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">Mobile</p>
                    <a
                      href={RESUME_PROFILE.contact.mobileHref}
                      className="mt-0.5 block font-mono text-sm font-semibold tabular-nums text-slate-900 hover:text-blue-700"
                    >
                      {RESUME_PROFILE.contact.mobile}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(RESUME_PROFILE.contact.mobile, 'phone')
                  }
                  aria-label="Copy mobile number"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 p-5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">Email</p>
                    <a
                      href={RESUME_PROFILE.contact.emailHref}
                      className="mt-0.5 block truncate text-sm font-semibold text-slate-900 hover:text-blue-700"
                    >
                      {RESUME_PROFILE.contact.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(RESUME_PROFILE.contact.email, 'email')
                  }
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3.5 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Institution</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    {RESUME_PROFILE.education.college}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={onDownloadPdf}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 cursor-pointer"
              >
                {pdfDownloaded ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Resume PDF Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Download Resume PDF</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <h3 className="text-lg font-bold text-slate-900">
                Send an Internship Message
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Compose a quick message for internship interviews or project
                inquiries.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter or Team Lead"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-2 focus:outline-offset-0 focus:outline-blue-700/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-2 focus:outline-offset-0 focus:outline-blue-700/20"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share internship role details, schedule, or interview availability..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-2 focus:outline-offset-0 focus:outline-blue-700/20"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {formError}
                </p>
              )}

              {formNotice && (
                <p
                  role="status"
                  className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-xs font-medium text-blue-800"
                >
                  {formNotice}
                </p>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 cursor-pointer"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
