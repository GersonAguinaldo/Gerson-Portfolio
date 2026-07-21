import { useEffect, useMemo, useRef, useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [indicatorX, setIndicatorX] = useState(0);
  const navLinkRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const navItems = useMemo(
    () => [
      { name: 'Home', href: '#home', id: 'home' },
      { name: 'Works', href: '#projects', id: 'projects' },
      { name: 'Services', href: '#skills', id: 'skills' },
      { name: 'About me', href: '#about', id: 'about' },
    ],
    [],
  );

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const updateActiveSection = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let currentIndex = 0;

      sections.forEach((section, index) => {
        if (section.offsetTop <= marker) currentIndex = index;
      });

      const current = sections[currentIndex];
      const next = sections[currentIndex + 1];
      const distance = next ? next.offsetTop - current.offsetTop : 1;
      const progressToNext = next
        ? Math.min(Math.max((marker - current.offsetTop) / distance, 0), 1)
        : 0;
      const currentLink = navLinkRefs.current[currentIndex];
      const nextLink = navLinkRefs.current[currentIndex + 1];
      const currentCenter = currentLink
        ? currentLink.offsetLeft + currentLink.offsetWidth / 2
        : 0;
      const nextCenter = nextLink
        ? nextLink.offsetLeft + nextLink.offsetWidth / 2
        : currentCenter;

      setActiveId(current.id);
      setIndicatorX(currentCenter + (nextCenter - currentCenter) * progressToNext);
    };

    requestAnimationFrame(updateActiveSection);
    window.addEventListener('load', updateActiveSection);
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('load', updateActiveSection);
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [navItems]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-[24px] border border-white/80 bg-white/75 px-4 py-3 shadow-[0_18px_60px_rgba(61,89,108,0.14)] backdrop-blur-xl sm:px-6">
        <a href="#home" className="text-xl font-black tracking-tight text-slate-800">
          gerson<span className="text-sky-500">.</span>
        </a>

        <ul className="relative hidden w-[440px] grid-cols-4 text-center text-sm md:grid">
          <span
            className="pointer-events-none absolute -bottom-1 left-0 h-1.5 w-1.5 rounded-full bg-sky-500"
            style={{ transform: `translateX(${indicatorX}px) translateX(-50%)` }}
            aria-hidden="true"
          />
          {navItems.map((item, index) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  ref={(element) => {
                    navLinkRefs.current[index] = element;
                  }}
                  className={[
                    'block py-2 font-semibold transition',
                    isActive ? 'text-sky-600' : 'text-slate-500 hover:text-slate-900',
                  ].join(' ')}
                >
                  {item.name}
                </a>
              </li>
            );
          })}
        </ul>

        <a
          className="hidden rounded-2xl bg-sky-500 px-5 py-3 text-xs font-bold uppercase tracking-wide text-white shadow-[0_12px_30px_rgba(14,165,233,0.28)] transition hover:-translate-y-0.5 hover:bg-sky-600 md:inline-flex"
          href="#contact"
        >
          Let's talk
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm md:hidden"
          onClick={() => setIsMenuOpen((value) => !value)}
          aria-label="Ouvrir le menu"
          aria-expanded={isMenuOpen}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            {isMenuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {isMenuOpen ? (
        <div className="mx-auto mt-3 max-w-6xl rounded-[22px] border border-white/80 bg-white/90 p-3 shadow-xl backdrop-blur-xl md:hidden">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={[
                'block rounded-2xl px-4 py-3 text-sm font-semibold hover:bg-sky-50 hover:text-sky-700',
                activeId === item.id ? 'text-sky-600' : 'text-slate-600',
              ].join(' ')}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 flex rounded-2xl bg-sky-500 px-4 py-3 text-sm font-bold text-white"
            onClick={() => setIsMenuOpen(false)}
          >
            Let's talk
          </a>
        </div>
      ) : null}
    </header>
  );
};

export default Header;
