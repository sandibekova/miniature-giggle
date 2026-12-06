import { Award, CheckCircle2, Droplets, Lightbulb, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from './SectionHeading';

function AquaBotVisual() {
  return (
    <div className="relative mx-auto w-72 py-10 sm:w-96">
      {/* Deep ambient glow pool behind the robot */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(147,51,234,0.55),transparent_62%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.3),transparent_60%)] blur-2xl"
      />

      {/* Outer dashed orbit ring */}
      <div
        aria-hidden="true"
        className="animate-spin-slower pointer-events-none absolute inset-0 rounded-full border border-dashed border-violet-400/30"
        style={{ margin: '8px' }}
      />

      {/* Inner solid orbit ring */}
      <div
        aria-hidden="true"
        className="animate-spin-slower-rev pointer-events-none absolute rounded-full border border-fuchsia-400/20"
        style={{ inset: '28px' }}
      />

      {/* Orbit travelling dots */}
      <div
        aria-hidden="true"
        className="animate-spin-slower pointer-events-none absolute rounded-full"
        style={{ inset: '8px' }}
      >
        <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-300 shadow-[0_0_14px_4px_rgba(240,171,252,0.95)]" />
        <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-violet-300 shadow-[0_0_10px_4px_rgba(196,181,253,0.85)]" />
      </div>
      <div
        aria-hidden="true"
        className="animate-spin-slower-rev pointer-events-none absolute rounded-full"
        style={{ inset: '28px' }}
      >
        <span className="absolute right-0 top-1/2 h-2 w-2 translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 shadow-[0_0_10px_3px_rgba(125,211,252,0.85)]" />
      </div>

      {/* Robot image — slow Y-rotation + pulsing purple glow */}
      <div className="aquabot-rotate relative mx-auto flex items-center justify-center">
        <img
          src="/image.png"
          alt="AquaBot — Noilence water quality monitoring robot"
          className="aquabot-glow relative z-10 h-auto w-full object-contain"
          style={{ maxHeight: '300px' }}
          draggable={false}
        />
      </div>
    </div>
  );
}

interface StepProps {
  icon: React.ReactNode;
  title: string;
  text: string;
}

function Step({ icon, title, text }: StepProps) {
  return (
    <div className="reveal glass-panel rounded-2xl p-6 transition-all duration-300 hover:border-fuchsia-400/40 hover:shadow-[0_0_32px_-10px_rgba(168,85,247,0.55)] sm:p-7">
      <div className="mb-3 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-violet-500/35 to-fuchsia-500/25 text-fuchsia-200">
          {icon}
        </span>
        <h3 className="text-base font-bold text-white">{title}</h3>
      </div>
      <p className="text-sm leading-relaxed text-violet-200/85">{text}</p>
    </div>
  );
}

export default function Noilence() {
  const { t } = useLanguage();
  return (
    <section id="noilence" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={t.noilence.title} subtitle={t.noilence.subtitle} />

        <div className="reveal glass-panel mb-10 overflow-hidden rounded-3xl">
          <div className="relative px-6 pb-4 pt-8 sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(124,58,237,0.18),transparent_65%)]"
            />
            <AquaBotVisual />
            <p className="mt-2 pb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-violet-300/60">
              AquaBot · Noilence
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Step
            icon={<Droplets size={20} aria-hidden="true" />}
            title={t.noilence.problem.title}
            text={t.noilence.problem.text}
          />
          <Step
            icon={<Lightbulb size={20} aria-hidden="true" />}
            title={t.noilence.solution.title}
            text={t.noilence.solution.text}
          />
          <Step
            icon={<TrendingUp size={20} aria-hidden="true" />}
            title={t.noilence.impact.title}
            text={t.noilence.impact.text}
          />
        </div>

        <div className="reveal glass-panel mt-6 rounded-2xl p-6 sm:p-8">
          <h3 className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-violet-200 sm:text-base">
            <Award size={18} className="text-fuchsia-300" aria-hidden="true" />
            {t.noilence.feats.title}
          </h3>
          <ul className="grid gap-3 sm:grid-cols-3">
            {t.noilence.feats.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-violet-400/15 bg-violet-500/8 px-4 py-3 text-sm font-medium text-violet-100"
              >
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-fuchsia-300" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
