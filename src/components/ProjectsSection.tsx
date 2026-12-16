import { useState } from 'react';
import { FolderGit2, Layers } from 'lucide-react';
import { PROJECT_TRACKS, RESUME_PROFILE } from '../data/resumeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function ProjectsSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [selectedTrackId, setSelectedTrackId] = useState(PROJECT_TRACKS[0].id);

  const selectedTrack =
    PROJECT_TRACKS.find((track) => track.id === selectedTrackId) ??
    PROJECT_TRACKS[0];

  return (
    <section
      id="projects"
      ref={ref}
      className={`reveal-section border-t border-slate-200 bg-white py-16 sm:py-20 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-700">
          <FolderGit2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Projects</span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="max-w-xl text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Learning &amp; Project Exploration
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-slate-600">
              {RESUME_PROFILE.projectsStatement}
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {PROJECT_TRACKS.map((track, idx) => {
              const isActive = track.id === selectedTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrackId(track.id)}
                  className={`w-full rounded-xl border p-5 text-left transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'border-blue-700 bg-blue-50/60'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums">0{idx + 1}</span>
                    <span className="font-medium text-blue-700">
                      {track.language} · {track.status}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900">
                    {track.title}
                  </h3>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-blue-700 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold text-blue-700">
                  {selectedTrack.language} · {selectedTrack.status}
                </span>
              </div>
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              {selectedTrack.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {selectedTrack.summary}
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-xs font-semibold text-slate-500">
                Key Concepts &amp; Development Goals
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                {selectedTrack.learningGoals.map((goal) => (
                  <li key={goal} className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-blue-700" aria-hidden="true">
                      —
                    </span>
                    <span>{goal}</span>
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
