import { useState } from 'react';
import { Code2, Terminal } from 'lucide-react';
import { SkillModule, TECHNICAL_SKILLS } from '../data/resumeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

function PythonMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 text-blue-700"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3c-2.8 0-4 1.1-4 3.2V8h5v1.5H6.5C4.5 9.5 3 10.9 3 13.5S4.5 17.5 6.5 17.5H8v-2.2c0-1.9 1.3-3.3 3.4-3.3h4.2c1.4 0 2.4-1 2.4-2.4V6.2C18 4.1 15.8 3 12 3Z" />
      <path d="M12 21c2.8 0 4-1.1 4-3.2V16h-5v-1.5h6.5c2 0 3.5-1.4 3.5-4s-1.5-4-3.5-4H16v2.2c0 1.9-1.3 3.3-3.4 3.3H8.4C7 12 6 13 6 14.4v3.4C6 19.9 8.2 21 12 21Z" />
      <circle cx="10" cy="5.5" r="0.6" fill="currentColor" />
      <circle cx="14" cy="18.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function JavaMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 text-blue-700"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h11v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-4Z" />
      <path d="M16 13h2a2.5 2.5 0 0 1 0 5h-2" />
      <path d="M8 8c0-1.5 1.5-2 1.5-3.5" />
      <path d="M12 8c0-1.5 1.5-2 1.5-3.5" />
      <path d="M4 21h14" />
    </svg>
  );
}

function SkillCard({ skill }: { skill: SkillModule }) {
  const [activeFocusIndex, setActiveFocusIndex] = useState(0);
  const activeFocus = skill.focusAreas[activeFocusIndex];

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 transition-colors duration-150 hover:border-blue-300">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
              {skill.id === 'python' ? <PythonMark /> : <JavaMark />}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{skill.name}</h3>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                {skill.tagline}
              </p>
            </div>
          </div>

          <Terminal className="h-5 w-5 text-slate-400 shrink-0" aria-hidden="true" />
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-600">
          {skill.description}
        </p>

        <div className="mt-6">
          <p className="text-xs font-semibold text-slate-500">
            Select a topic to inspect practice focus
          </p>
          <div
            role="tablist"
            aria-label={`${skill.name} focus areas`}
            className="mt-2.5 flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1"
          >
            {skill.focusAreas.map((area, index) => {
              const isSelected = index === activeFocusIndex;
              return (
                <button
                  key={area.title}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFocusIndex(index)}
                  className={`min-h-[36px] flex-1 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {area.title.split('&')[0].trim()}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-semibold text-slate-900">{activeFocus.title}</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          {activeFocus.detail}
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs leading-relaxed text-slate-800">
          <code>{activeFocus.sampleCode}</code>
        </pre>
      </div>
    </article>
  );
}

export function SkillsSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`reveal-section border-t border-slate-200 bg-slate-50 py-16 sm:py-20 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-700">
              <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Technical Skills</span>
            </div>
            <h2 className="mt-3 max-w-xl text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Core Programming Languages
            </h2>
          </div>

          <p className="max-w-md text-sm text-slate-600">
            Focused on writing clean, structured code in Python and Java while
            building readiness for software development internships.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TECHNICAL_SKILLS.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
