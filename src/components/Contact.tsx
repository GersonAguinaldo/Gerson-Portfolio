import { profile } from '../content';
import Reveal from './Reveal';

const Contact = () => {
  const contactCards = [
    {
      label: 'Emails',
      items: profile.contact.emails,
      getHref: (value: string) => (value.includes('@') ? `mailto:${value}` : undefined),
    },
    {
      label: 'Téléphones',
      items: profile.contact.phones,
      getHref: (value: string) => (value.startsWith('+') ? `tel:${value.replace(/\s/g, '')}` : undefined),
    },
  ];

  return (
    <section id="contact" className="bg-[#f8fbfc]">
      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-12">
        <div className="overflow-hidden rounded-[24px] border border-slate-100 bg-white shadow-[0_16px_44px_rgba(45,64,78,0.1)]">
          <div className="grid lg:grid-cols-12">
            <div className="relative z-10 bg-slate-900 p-5 text-white sm:p-6 lg:col-span-5 lg:p-6">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-sky-300">Contact</p>
                <h2 className="mt-2 max-w-sm text-2xl font-black tracking-tight">
                  Parlons de votre prochain projet.
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
                  Retrouvez ici mes coordonnées directes, mes réseaux professionnels et le lien de mon portfolio.
                </p>
              </Reveal>

              <div className="mt-5 space-y-2.5">
                {contactCards.map((card, cardIndex) => (
                  <Reveal key={card.label} delayMs={120 + cardIndex * 80}>
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">{card.label}</p>
                      <div className="mt-2 space-y-1.5">
                        {card.items.map((item) => {
                          const href = card.getHref(item);
                          const className = "block break-words text-sm font-bold text-white transition hover:text-sky-200";

                          return href ? (
                            <a key={item} href={href} className={className}>
                              {item}
                            </a>
                          ) : (
                            <p key={item} className="break-words text-sm font-bold text-white/70">
                              {item}
                            </p>
                          );
                        })}
                      </div>
                    </div>
                  </Reveal>
                ))}

                <Reveal delayMs={300}>
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Réseaux & portfolio</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {profile.contact.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-sky-300 hover:text-sky-200"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal delayMs={380}>
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Localisation</p>
                    <p className="mt-2 text-sm font-bold text-white">{profile.location}</p>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="relative flex items-end justify-center overflow-hidden bg-white px-6 pt-4 lg:col-span-7 lg:px-8">
              <Reveal delayMs={160}>
                <img
                  src="/gerson-4.png"
                  alt={profile.name}
                  className="relative z-10 max-h-[520px] w-auto max-w-full object-contain"
                  loading="lazy"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
