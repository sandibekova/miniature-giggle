import { GraduationCap } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from './SectionHeading';

export default function Education() {
  const { t } = useLanguage();
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={t.education.title} subtitle={t.education.subtitle} />
        <div className="relative grid gap-8 md:grid-cols-2">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-fuchsia-400/30 to-transparent md:block"
          />
          {t.education.items.map((item, i) => (
            <article
              key={item.school}
              className={`reveal glass-panel relative rounded-2xl p-7 transition-all duration-300 hover:border-fuchsia-400/40 hover:shadow-[0_0_36px_-8px_rgba(168,85,247,0.5)] ${
                i % 2 === 1 ? 'md:mt-16' : ''
              }`}
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500/30 to-fuchsia-500/20 text-fuchsia-200">
                <GraduationCap size={22} aria-hidden="true" />
              </div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-fuchsia-300/90">
                {item.period}
              </p>
              <h3 className="mt-2 text-lg font-bold leading-snug text-white">{item.school}</h3>
              <p className="mt-1 text-sm font-semibold text-violet-200">{item.degree}</p>
              <p className="mt-3 text-sm leading-relaxed text-violet-300/80">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
