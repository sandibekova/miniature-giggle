import { Briefcase, Globe2, MessageSquare } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from './SectionHeading';

export default function Skills() {
  const { t } = useLanguage();
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={t.skills.title} subtitle={t.skills.subtitle} />

        <div className="grid gap-7 lg:grid-cols-2">
          <div className="reveal glass-panel rounded-2xl p-6 sm:p-8">
            <h3 className="mb-6 flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.16em] text-violet-200">
              <Globe2 size={18} className="text-fuchsia-300" aria-hidden="true" />
              {t.skills.languagesTitle}
            </h3>
            <ul className="space-y-5">
              {t.skills.languages.map((l) => (
                <li key={l.name}>
                  <div className="mb-2 flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{l.name}</span>
                    <span className="text-xs font-medium text-fuchsia-300/90">{l.level}</span>
                  </div>
                  <div
                    role="presentation"
                    className="h-1.5 overflow-hidden rounded-full bg-violet-900/60"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-fuchsia-300 shadow-[0_0_10px_rgba(192,132,252,0.55)]"
                      style={{ width: `${l.pct}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal glass-panel rounded-2xl p-6 sm:p-8">
            <h3 className="mb-6 flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.16em] text-violet-200">
              <Briefcase size={18} className="text-fuchsia-300" aria-hidden="true" />
              {t.skills.rolesTitle}
            </h3>
            <ul className="space-y-3.5">
              {t.skills.roles.map((r) => (
                <li
                  key={r.title}
                  className="flex items-start gap-3.5 rounded-xl border border-violet-400/15 bg-violet-500/8 p-4 transition-all duration-300 hover:border-fuchsia-400/35 hover:bg-violet-500/12"
                >
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet-500/40 to-fuchsia-500/30 text-fuchsia-200">
                    <MessageSquare size={15} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{r.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-violet-300/80">{r.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
