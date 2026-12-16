import { ArrowUp } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-xs text-slate-500">
          {RESUME_PROFILE.name} · {RESUME_PROFILE.title}
        </p>

        <div className="flex items-center gap-5 text-xs font-medium text-slate-600">
          <a href="#about" className="hover:text-blue-700 transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-blue-700 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-blue-700 transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-blue-700 transition-colors">
            Contact
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-blue-700 hover:underline hover:underline-offset-4"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
