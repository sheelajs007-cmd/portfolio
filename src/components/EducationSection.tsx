import { BookOpen, GraduationCap } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function EducationSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="education"
      ref={ref}
      className={`reveal-section border-t border-slate-200 bg-white py-16 sm:py-20 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-700">
          <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Education</span>
        </div>

        <h2 className="mt-3 max-w-xl text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Academic Background
        </h2>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-white text-blue-700">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-blue-700">
                    Undergraduate Engineering Degree
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                    {RESUME_PROFILE.education.degree}
                  </h3>
                  <p className="mt-2 text-base font-medium text-slate-700">
                    {RESUME_PROFILE.education.college}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    {RESUME_PROFILE.education.status}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <BookOpen className="h-4 w-4 text-blue-700 shrink-0" aria-hidden="true" />
                <span>Core Academic Focus</span>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                {RESUME_PROFILE.education.courseworkFocus.map((topic) => (
                  <li key={topic} className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-blue-700" aria-hidden="true">
                      —
                    </span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
