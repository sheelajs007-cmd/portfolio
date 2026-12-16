import { Award } from 'lucide-react';
import { ACHIEVEMENTS_LIST } from '../data/resumeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function AchievementsSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="achievements"
      ref={ref}
      className={`reveal-section border-t border-slate-200 bg-white py-16 sm:py-20 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-700">
          <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Achievements</span>
        </div>

        <h2 className="mt-3 max-w-xl text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Academic Standing &amp; Core Milestones
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS_LIST.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono tabular-nums text-blue-700 font-semibold">
                    {item.index}
                  </span>
                  <span>{item.context}</span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
