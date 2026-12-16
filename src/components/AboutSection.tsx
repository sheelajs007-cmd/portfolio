import { Globe2, Sparkles, UserCheck } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function AboutSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-section border-t border-slate-200 bg-slate-50 py-16 sm:py-20 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-700">
              <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>About Me</span>
            </div>

            <h2 className="mt-3 max-w-xl text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Focused on strong software fundamentals and practical engineering growth
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 max-w-[65ch]">
              <p>{RESUME_PROFILE.careerObjective}</p>
              <p>
                As a 2nd year Bachelor of Engineering student in Computer Science
                and Engineering at {RESUME_PROFILE.education.college}, I am building
                a disciplined foundation in Python and Java while strengthening my
                problem-solving, teamwork, and leadership capabilities.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                <Sparkles className="h-4 w-4 text-blue-700 shrink-0" aria-hidden="true" />
                <h3>Personal Strengths</h3>
              </div>

              <ul className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                {RESUME_PROFILE.strengths.map((strength, idx) => (
                  <li
                    key={strength}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <span className="font-medium text-slate-800">{strength}</span>
                    <span className="font-mono text-xs tabular-nums text-slate-400">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                <Globe2 className="h-4 w-4 text-blue-700 shrink-0" aria-hidden="true" />
                <h3>Languages Known</h3>
              </div>

              <div className="mt-4 flex items-center gap-3 border-t border-slate-200 pt-4 text-sm text-slate-700">
                {RESUME_PROFILE.languages.map((lang, index) => (
                  <div key={lang} className="flex items-center gap-3">
                    <span className="font-medium text-slate-900">{lang}</span>
                    {index < RESUME_PROFILE.languages.length - 1 && (
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
