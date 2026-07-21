import Reveal from './Reveal';

const Skills = () => {
  const services = [
    {
      title: 'Front-end vivant',
      note: 'Interfaces React/Angular propres, responsives et alignées sur un usage réel.',
      chips: ['React', 'Angular', 'TypeScript', 'Tailwind'],
    },
    {
      title: 'Back-end solide',
      note: 'APIs, bases de données et logique métier avec une structure maintenable.',
      chips: ['Node.js', 'Express', 'MongoDB'],
    },
    {
      title: 'Apps desktop',
      note: 'Outils internes et workflows desktop avec Electron quand le navigateur ne suffit pas.',
      chips: ['Electron', 'Vite', 'Packaging', 'Support'],
    },
    {
      title: 'Delivery produit',
      note: 'Cahier des charges, priorisation, tests utiles et accompagnement de mise en prod.',
      chips: ['Figma', 'Agile', 'Documentation'],
    },
  ];

  return (
    <section id="skills" className="bg-[#eef5f8]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-sky-500">Services</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-black tracking-tight text-slate-900">
            Ce que j'apporte dans une équipe produit.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.title} delayMs={index * 80}>
              <article className="group h-full rounded-[30px] border border-white bg-white/74 p-6 shadow-[0_18px_52px_rgba(45,64,78,0.1)] transition hover:-translate-y-1 hover:bg-white">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-black text-slate-900">{service.title}</h3>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 transition group-hover:bg-sky-500 group-hover:text-white">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{service.note}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.chips.map((chip) => (
                    <span key={chip} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                      {chip}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
