import { profile } from '../content';
import Reveal from './Reveal';

const Hero = () => {
  const floatingRoles = [
    { title: 'Full-Stack Developer', detail: 'React / Node.js', className: 'right-5 top-16 md:right-16' },
    { title: 'Desktop Apps', detail: 'Electron workflows', className: 'right-4 bottom-36 md:right-20' },
    { title: 'Product Mindset', detail: 'UI, delivery, support', className: 'left-4 bottom-20 md:left-12' },
  ];

  const stackBadges = ['React', 'Node.js', 'Electron', 'TypeScript'];

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(255,255,255,0.9),transparent_17%),radial-gradient(circle_at_88%_12%,rgba(186,230,253,0.8),transparent_20%),linear-gradient(180deg,#eef5f8_0%,#f8fbfc_52%,#eef5f8_100%)]" />
      <div className="pointer-events-none absolute left-10 top-16 h-4 w-4 rounded-full bg-white shadow-[0_0_26px_rgba(255,255,255,0.95)]" />
      <div className="pointer-events-none absolute bottom-20 right-28 h-5 w-5 rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,0.95)]" />
      <div className="pointer-events-none absolute left-[8%] top-[36%] h-14 w-14 rounded-full border border-white/80 bg-white/35 shadow-[0_18px_40px_rgba(71,93,110,0.12)]" />
      <div className="pointer-events-none absolute right-[11%] top-[24%] h-8 w-8 rounded-full border border-sky-100 bg-sky-100/70 shadow-[0_18px_36px_rgba(14,165,233,0.18)]" />

      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[34px] border border-white/90 bg-white/62 px-6 pb-0 pt-12 shadow-[0_28px_90px_rgba(69,93,112,0.18)] backdrop-blur-xl sm:px-10 lg:min-h-[640px] lg:px-14 lg:pt-16">
        <div className="pointer-events-none absolute right-[35%] top-20 hidden h-14 w-14 rotate-12 rounded-2xl border border-white/80 bg-white/60 shadow-[0_16px_42px_rgba(71,93,110,0.13)] lg:block">
          <span className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[6px] border-slate-300" />
        </div>
        <div className="pointer-events-none absolute bottom-16 right-[43%] hidden h-20 w-20 -rotate-12 rounded-full border border-slate-200 bg-white/55 shadow-[0_18px_48px_rgba(71,93,110,0.12)] lg:block">
          <span className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-100" />
        </div>

        <div className="grid min-h-[560px] gap-8 lg:grid-cols-[1fr_1.12fr_0.88fr] lg:items-center">
          <div className="relative z-10 pb-8 lg:pb-24">
            <Reveal>
              <p className="text-2xl font-semibold tracking-tight text-slate-900">Hello, I'm</p>
            </Reveal>
            <Reveal delayMs={80}>
              <h1 className="mt-3 text-5xl font-black uppercase leading-none tracking-tight text-slate-800 drop-shadow-[4px_6px_0_rgba(148,163,184,0.28)] sm:text-7xl">
                Gerson
              </h1>
            </Reveal>
            <Reveal delayMs={160}>
              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
                {profile.summary}
              </p>
            </Reveal>
            <Reveal delayMs={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-[0_16px_34px_rgba(15,23,42,0.18)] transition hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  Voir mes projets
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-700"
                >
                  {profile.email}
                </a>
              </div>
            </Reveal>

            <Reveal delayMs={320}>
              <div className="mt-8 flex max-w-sm flex-wrap gap-2">
                {stackBadges.map((badge) => (
                  <span key={badge} className="rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-xs font-bold text-slate-600 shadow-sm">
                    {badge}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="relative order-first mx-auto flex h-[420px] w-full max-w-[420px] items-end justify-center lg:order-none lg:h-full lg:max-w-none">
            <div className="absolute bottom-0 h-[78%] w-[92%] rounded-t-full bg-[radial-gradient(circle_at_50%_15%,#ffffff_0%,#e4eef4_48%,#cfdde6_100%)] shadow-[inset_0_0_70px_rgba(255,255,255,0.9)]" />
            <div className="absolute -left-3 bottom-36 z-20 hidden rounded-3xl border border-white/90 bg-white/85 p-3 shadow-[0_20px_45px_rgba(71,93,110,0.16)] backdrop-blur sm:block lg:-left-10 lg:bottom-44">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 18l6-6-6-6" />
                    <path d="M8 6l-6 6 6 6" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-black text-slate-900">Clean Code</p>
                  <p className="text-xs text-slate-500">Maintenable</p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-24 right-0 z-20 hidden rounded-3xl border border-white/90 bg-white/85 p-4 shadow-[0_20px_45px_rgba(71,93,110,0.16)] backdrop-blur sm:block lg:-right-4">
              <div className="flex items-end gap-2">
                <span className="h-10 w-5 rounded-full bg-sky-300" />
                <span className="h-16 w-5 rounded-full bg-blue-500" />
                <span className="h-8 w-5 rounded-full bg-slate-300" />
              </div>
              <p className="mt-3 text-xs font-bold text-slate-600">Delivery fiable</p>
            </div>
            <img
              src="/gerson-1.png"
              alt={profile.name}
              className="relative z-10 h-full max-h-[560px] w-auto object-contain drop-shadow-[0_26px_45px_rgba(45,64,78,0.22)]"
              loading="eager"
            />
          </div>

          <div className="relative z-10 hidden h-full lg:block">
            {floatingRoles.map((role, index) => (
              <Reveal key={role.title} delayMs={140 + index * 100}>
                <div className={`absolute ${role.className} w-52 rounded-3xl border border-white/85 bg-white/80 p-3 shadow-[0_18px_46px_rgba(71,93,110,0.16)] backdrop-blur`}>
                  <div className="mb-3 h-24 overflow-hidden rounded-2xl bg-gradient-to-br from-sky-100 via-white to-slate-100">
                    <div className="grid h-full grid-cols-3 gap-2 p-3">
                      <span className="rounded-xl bg-sky-400/80" />
                      <span className="rounded-xl bg-slate-300" />
                      <span className="rounded-xl bg-blue-500/80" />
                      <span className="col-span-2 rounded-xl bg-white shadow-sm" />
                      <span className="rounded-xl bg-slate-200" />
                    </div>
                  </div>
                  <p className="text-center text-sm font-bold text-slate-800">{role.title}</p>
                  <p className="mt-1 text-center text-xs text-slate-500">{role.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="relative z-20 -mt-4 grid gap-3 pb-7 sm:grid-cols-3 lg:hidden">
          {floatingRoles.map((role) => (
            <div key={role.title} className="rounded-3xl border border-white bg-white/80 p-4 shadow-[0_14px_36px_rgba(71,93,110,0.12)]">
              <p className="text-sm font-black text-slate-900">{role.title}</p>
              <p className="mt-1 text-xs text-slate-500">{role.detail}</p>
            </div>
          ))}
        </div>

        <div className="absolute bottom-7 left-8 hidden items-center gap-3 sm:flex">
          {profile.socials.slice(1).map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-600"
              aria-label={social.label}
            >
              {social.label.slice(0, 2)}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
