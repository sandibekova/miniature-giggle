import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { LANGS, type Lang } from '@/i18n/content';

const SECTIONS = ['home', 'education', 'journey', 'achievements', 'noilence', 'skills', 'contact'] as const;

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navItems = SECTIONS.map((id) => ({ id, label: t.nav[id] }));

  const handleLang = (code: Lang) => {
    setLang(code);
    const el = document.getElementById(active);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'bg-[#0d0722]/88 backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_8px_32px_-8px_rgba(107,33,168,0.4)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[62px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2.5 rounded-full px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/70"
        >
          <span
            aria-hidden="true"
            className="relative grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-[11px] font-extrabold text-white shadow-[0_0_20px_rgba(192,132,252,0.55)]"
          >
            SS
            <span className="absolute inset-0 rounded-full border border-white/20" />
          </span>
          <span className="hidden text-sm font-semibold tracking-wide text-white/90 sm:inline">
            Saida Sandibekova
          </span>
        </a>

        {/* Desktop nav — compresses gracefully */}
        <nav className="hidden min-w-0 flex-1 justify-center lg:flex" aria-label={t.ui.mainNav}>
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative block whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/70 ${
                    active === item.id
                      ? 'text-white'
                      : 'text-violet-200/65 hover:text-white/90'
                  }`}
                >
                  {item.label}
                  {active === item.id && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1 h-[1.5px] rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400 opacity-90"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right controls */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label={t.ui.langSwitcher}
            className="flex items-center gap-px rounded-full border border-violet-400/20 bg-violet-950/60 p-0.5 backdrop-blur-md"
          >
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => handleLang(l.code)}
                aria-pressed={lang === l.code}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/70 ${
                  lang === l.code
                    ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-[0_0_12px_rgba(192,132,252,0.5)]'
                    : 'text-violet-300/70 hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-violet-400/20 bg-violet-950/60 text-violet-200 backdrop-blur-md transition-colors hover:text-white lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/70"
            aria-expanded={open}
            aria-label={t.ui.toggleNav}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden border-t border-white/[0.06] bg-[#0d0722]/95 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <nav aria-label={t.ui.mobileNav}>
          <ul className="space-y-0.5 px-4 py-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/70 ${
                    active === item.id
                      ? 'bg-violet-500/15 text-white'
                      : 'text-violet-200/70 hover:bg-violet-500/10 hover:text-white'
                  }`}
                >
                  {active === item.id && (
                    <span
                      aria-hidden="true"
                      className="mr-2 h-1.5 w-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_6px_rgba(240,171,252,1)]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
