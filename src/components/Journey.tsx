import type { ReactNode } from 'react';
import { BookOpen, Compass, Heart } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from './SectionHeading';

export default function Journey() {
  const { t } = useLanguage();
  const j = t.journey;
  return (
    <section id="journey" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={j.title} subtitle={j.subtitle} />

        <div className="reveal glass-panel mb-7 rounded-2xl p-6 sm:p-8">
          <h3 className="mb-6 flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.16em] text-violet-200">
            <BookOpen size={18} className="text-fuchsia-300" aria-hidden="true" />
            {j.subjectsTitle}
          </h3>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {j.subjects.map((s) => (
              <li
                key={s.name}
                className="rounded-xl border border-violet-400/15 bg-violet-500/8 p-4 transition-all duration-300 hover:border-fuchsia-400/35 hover:bg-violet-500/12"
              >
                <p className="text-sm font-bold text-white">{s.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-violet-300/80">{s.desc}</p>
              </li>
            ))}
          </ul>
          <h4 className="mb-3 mt-7 text-xs font-bold uppercase tracking-[0.16em] text-fuchsia-300/90">
            {j.currentTitle}
          </h4>
          <ul className="flex flex-wrap gap-2.5">
            {j.current.map((c) => (
              <li
                key={c}
                className="rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3.5 py-1.5 text-xs font-semibold text-fuchsia-100"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          <ListPanel icon={<Compass size={18} className="text-fuchsia-300" aria-hidden="true" />} title={j.plansTitle} items={j.plans} />
          <ListPanel icon={<Heart size={18} className="text-fuchsia-300" aria-hidden="true" />} title={j.hobbiesTitle} items={j.hobbies} />
        </div>
      </div>
    </section>
  );
}

function ListPanel({ icon, title, items }: { icon: ReactNode; title: string; items: string[] }) {
  return (
    <div className="reveal glass-panel rounded-2xl p-6 sm:p-8">
      <h3 className="mb-5 flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.16em] text-violet-200">
        {icon}
        {title}
      </h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-violet-100/90">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-300 shadow-[0_0_8px_rgba(240,171,252,0.8)]" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
