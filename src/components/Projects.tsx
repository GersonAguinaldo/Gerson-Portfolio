import { useMemo, useState } from 'react';
import { featuredProjects, type Project } from '../content';
import Reveal from './Reveal';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const projects = useMemo(() => featuredProjects, []);

  return (
    <section id="projects" className="relative overflow-hidden bg-[#f8fbfc]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-sky-500">Works</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
                Des projets concrets, pas des cartes génériques.
              </h2>
            </Reveal>
          </div>
          <Reveal delayMs={120}>
            <p className="max-w-2xl text-base leading-8 text-slate-600 lg:ml-auto">
              Chaque réalisation garde sa capture, son contexte et son rôle. L'objectif: montrer le produit vivant, avec assez de détails pour comprendre la valeur.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-14">
          {projects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <Reveal key={project.slug} delayMs={index * 90}>
                <article className="group grid gap-6 lg:grid-cols-12 lg:items-center">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className={[
                      'relative overflow-hidden rounded-[30px] border border-white bg-white p-3 text-left shadow-[0_24px_70px_rgba(45,64,78,0.13)] transition hover:-translate-y-1',
                      isReversed ? 'lg:order-2 lg:col-span-7' : 'lg:col-span-7',
                    ].join(' ')}
                  >
                    <div
                      className="absolute inset-0 opacity-[0.12]"
                      style={{ background: `radial-gradient(circle at 22% 18%, ${project.color}, transparent 36%)` }}
                    />
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-slate-100">
                      <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-slate-100 via-white to-sky-50 p-8 text-center">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">Visuel projet</p>
                          <p className="mt-3 text-2xl font-black text-slate-800">{project.title}</p>
                        </div>
                      </div>
                      <img
                        src={project.image}
                        alt={`Capture du projet ${project.title}`}
                        className="relative h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  </button>

                  <div className={isReversed ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5'}>
                    <div className="rounded-[30px] border border-white/90 bg-white/78 p-6 shadow-[0_20px_56px_rgba(45,64,78,0.1)] backdrop-blur sm:p-8">
                      <div className="flex items-center gap-3">
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: project.color }}
                          aria-hidden="true"
                        />
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
                          {project.eyebrow}
                        </p>
                      </div>
                      <h3 className="mt-4 text-3xl font-black tracking-tight text-slate-900">
                        {project.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-slate-600">{project.description}</p>

                      <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Impact</p>
                        <p className="mt-2 text-sm font-semibold text-slate-800">{project.metric}</p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.stack.slice(0, 5).map((tech) => (
                          <span key={tech} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-600"
                      >
                        Voir le détail
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M7 17L17 7" />
                          <path d="M7 7h10v10" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {selected ? <ProjectModal project={selected} onClose={() => setSelected(null)} /> : null}
    </section>
  );
};

export default Projects;
