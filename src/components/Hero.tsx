import { ArrowDown, Rocket, Sparkles } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section id="home" className="relative flex min-h-screen items-center pt-24 pb-16">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="reveal is-visible order-2 text-center lg:order-1 lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">
            <Sparkles size={13} className="text-fuchsia-300" aria-hidden="true" />
            {t.hero.greeting}
          </p>
          <h1 className="bg-gradient-to-br from-white via-violet-100 to-fuchsia-200 bg-clip-text text-4xl font-extrabold leading-[1.08] tracking-tight text-transparent sm:text-5xl lg:text-[3.5rem]">
            {t.hero.name}
          </h1>
          <p className="mt-5 text-sm font-semibold leading-relaxed text-violet-200/90 sm:text-base">
            {t.hero.role}
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-[1.75] text-violet-300/80 sm:text-base lg:mx-0">
            {t.hero.tagline}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#contact"
              className="w-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-8 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(168,85,247,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_48px_rgba(217,70,239,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300 sm:w-auto"
            >
              {t.hero.ctaContact}
            </a>
            <a
              href="#noilence"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-violet-400/40 bg-white/5 px-8 py-3 text-sm font-semibold text-violet-100 backdrop-blur-sm transition-all duration-300 hover:border-fuchsia-400/60 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300 sm:w-auto"
            >
              <Rocket size={15} aria-hidden="true" />
              {t.hero.ctaProjects}
            </a>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[280px] sm:max-w-xs lg:order-2 lg:max-w-sm">
          <div className="animate-float relative">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-violet-500/35 via-fuchsia-500/20 to-cyan-400/15 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-violet-300/20 shadow-[0_30px_80px_-20px_rgba(147,51,234,0.65)]">
              <img
                src="/profpgoto.jpeg"
                alt={t.hero.portraitAlt}
                className="aspect-[4/5] w-full object-cover object-top"
                loading="eager"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07040f]/60 via-transparent to-transparent"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-20 w-20 rounded-full border border-fuchsia-400/25 opacity-70"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 h-14 w-14 rounded-full border border-violet-400/35 opacity-70"
            />
            <span
              aria-hidden="true"
              className="absolute right-5 bottom-5 h-2 w-2 rounded-full bg-fuchsia-300 shadow-[0_0_12px_rgba(240,171,252,1)]"
            />
          </div>
        </div>
      </div>

      <a
        href="#education"
        aria-label={t.nav.education}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-violet-300/60 transition-colors hover:text-fuchsia-300 md:block"
      >
        <ArrowDown size={20} className="animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
