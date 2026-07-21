import Reveal from './Reveal';

const About = () => {
  const stats = [
    { label: 'Focus', value: 'Web + Desktop' },
    { label: 'Formation', value: 'Architecture logicielle' },
    { label: 'Base', value: 'Libreville, Gabon' },
  ];

  const timeline = [
    {
      title: 'SING SA - Développeur Full-Stack',
      detail: 'Produits internes, automatisation et applications web/desktop.',
    },
    {
      title: 'Assistant développeur web',
      detail: 'Features, corrections, intégration UI et accompagnement de mise en production.',
    },
    {
      title: 'ESGIS Libreville',
      detail: 'Licence Génie Logiciel, puis Master Architecture Logicielle en cours.',
    },
  ];

  return (
    <section id="about" className="bg-[#eef5f8]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-sky-500">About me</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-900">
                Je transforme les besoins métier en interfaces utilisables.
              </h2>
            </Reveal>
            <Reveal delayMs={100}>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Mon angle est simple: comprendre le contexte, choisir une architecture raisonnable, puis livrer une expérience que l'utilisateur peut adopter sans friction.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delayMs={160 + index * 70}>
                  <div className="rounded-3xl border border-white bg-white/72 p-5 shadow-[0_16px_44px_rgba(45,64,78,0.09)]">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                    <p className="mt-2 text-lg font-black text-slate-900">{stat.value}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="rounded-[34px] border border-white bg-white/72 p-6 shadow-[0_24px_70px_rgba(45,64,78,0.12)] backdrop-blur sm:p-8">
                <div className="grid gap-4 sm:grid-cols-3">
                  {['Analyser', 'Designer', 'Livrer'].map((step, index) => (
                    <div key={step} className="rounded-3xl bg-slate-50 p-5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sm font-black text-sky-700">
                        {index + 1}
                      </span>
                      <p className="mt-4 font-black text-slate-900">{step}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {index === 0 ? 'Clarifier le besoin.' : index === 1 ? 'Prototyper le flux.' : 'Stabiliser le produit.'}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 space-y-3">
                  {timeline.map((item, index) => (
                    <Reveal key={item.title} delayMs={120 + index * 80}>
                      <div className="flex gap-4 rounded-3xl border border-slate-100 bg-white p-5">
                        <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-sky-500 shadow-[0_0_0_6px_rgba(14,165,233,0.12)]" />
                        <div>
                          <p className="font-black text-slate-900">{item.title}</p>
                          <p className="mt-1 text-sm leading-6 text-slate-600">{item.detail}</p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
