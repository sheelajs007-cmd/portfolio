import { useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import { CERTIFICATION_TRACKS, CertificationTrack } from '../data/resumeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

type FilterOption = 'All' | CertificationTrack['category'];

const FILTER_OPTIONS: FilterOption[] = ['All', 'Python', 'Java', 'Core CSE'];

export function CertificationsSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [filter, setFilter] = useState<FilterOption>('All');

  const visibleTracks =
    filter === 'All'
      ? CERTIFICATION_TRACKS
      : CERTIFICATION_TRACKS.filter((item) => item.category === filter);

  return (
    <section
      id="certifications"
      ref={ref}
      className={`reveal-section border-t border-slate-200 bg-slate-50 py-16 sm:py-20 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-700">
              <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Certifications</span>
            </div>
            <h2 className="mt-3 max-w-xl text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Coursework &amp; Technical Learning Tracks
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter certification tracks"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start sm:self-auto"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filter === option
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {visibleTracks.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <div className="sm:col-span-5">
                <p className="text-xs font-medium text-blue-700">
                  {item.category} · {item.status}
                </p>
                <h3 className="mt-1 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">{item.provider}</p>
              </div>
              <div className="sm:col-span-7">
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
