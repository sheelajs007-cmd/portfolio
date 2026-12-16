import { useState } from 'react';
import { ArrowRight, Check, Code2, Download, Mail, Phone } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';

interface HeroSectionProps {
  onDownloadPdf: () => void;
  pdfDownloaded: boolean;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_cse_workspace_1797417153227.jpg';

export function HeroSection({ onDownloadPdf, pdfDownloaded }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-blue-700">
                Software Development Internship Candidate · 2nd Year CSE
              </p>

              <h1 className="mt-3 max-w-2xl text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                {RESUME_PROFILE.name}
              </h1>

              <p className="mt-3 text-lg font-medium text-slate-700 sm:text-xl">
                {RESUME_PROFILE.title}
              </p>

              <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-slate-600">
                {RESUME_PROFILE.careerObjective}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 cursor-pointer"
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

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-blue-700 hover:bg-slate-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span>Contact Me</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-sm text-slate-600">
              <a
                href={RESUME_PROFILE.contact.mobileHref}
                className="inline-flex items-center gap-2 font-mono text-slate-700 transition-colors hover:text-blue-700"
              >
                <Phone className="h-4 w-4 text-blue-700 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{RESUME_PROFILE.contact.mobile}</span>
              </a>

              <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
                ·
              </span>

              <a
                href={RESUME_PROFILE.contact.emailHref}
                className="inline-flex items-center gap-2 text-slate-700 transition-colors hover:text-blue-700"
              >
                <Mail className="h-4 w-4 text-blue-700 shrink-0" aria-hidden="true" />
                <span>{RESUME_PROFILE.contact.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Minimalist software engineering workspace with laptop and notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-white to-blue-50 p-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-200 bg-white text-blue-700">
                    <Code2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-base font-semibold text-slate-900">
                    {RESUME_PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Computer Science &amp; Engineering Portfolio
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Degree Program</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {RESUME_PROFILE.education.degree}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Institution</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {RESUME_PROFILE.education.college}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Core Programming</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              Python · Java
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Languages Known</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {RESUME_PROFILE.languages.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
