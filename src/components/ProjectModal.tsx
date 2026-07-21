import { useEffect } from 'react';
import type { Project } from '../content';
import TechLogo from './TechLogo';

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Détails du projet ${project.title}`}
    >
      <button className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm" onClick={onClose} aria-label="Fermer" />

      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-auto rounded-[30px] border border-white bg-white shadow-2xl">
        <div className="relative aspect-[16/8] overflow-hidden bg-slate-100">
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-slate-100 via-white to-sky-50 p-8 text-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">Visuel projet</p>
              <p className="mt-3 text-2xl font-black text-slate-800">{project.title}</p>
            </div>
          </div>
          <img
            src={project.image}
            alt={`Capture du projet ${project.title}`}
            className="relative h-full w-full object-cover object-top"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
          <button
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-slate-700 shadow-lg transition hover:bg-white hover:text-slate-950"
            onClick={onClose}
            aria-label="Fermer"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: project.color }} />
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
              {project.role ?? 'Projet'}{project.year ? ` - ${project.year}` : ''}
            </p>
          </div>
          <h3 className="mt-3 text-3xl font-black tracking-tight text-slate-900">{project.title}</h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{project.description}</p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Stack</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="flex w-20 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-2 py-3 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                    aria-label={tech}
                  >
                    <TechLogo tech={tech} />
                    <span className="text-[10px] font-bold leading-tight text-slate-600">{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Highlights</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="mr-auto rounded-2xl bg-sky-50 px-4 py-3 text-sm font-bold text-sky-800">
              {project.metric}
            </p>
            <button
              type="button"
              className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-600"
              onClick={onClose}
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
