import { Award, CheckCircle2, Droplets, Lightbulb, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from './SectionHeading';

function AquaBotVisual() {
  return (
    <div className="relative mx-auto w-72 py-8 sm:w-80">
      {/* Ambient glow pool */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(147,51,234,0.5),transparent_65%)] blur-3xl"
      />

      {/* Outer orbit ring */}
      <div
        aria-hidden="true"
        className="animate-spin-slower absolute inset-0 rounded-full border border-dashed border-violet-400/30"
        style={{ margin: '12px' }}
      />

      {/* Middle orbit ring */}
      <div
        aria-hidden="true"
        className="animate-spin-slower-rev absolute rounded-full border border-fuchsia-400/25"
        style={{ inset: '32px' }}
      />

      {/* Orbit dots */}
      <div
        aria-hidden="true"
        className="animate-spin-slower absolute rounded-full"
        style={{ inset: '12px' }}
      >
        <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-300 shadow-[0_0_14px_4px_rgba(240,171,252,0.9)]" />
        <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-violet-300 shadow-[0_0_10px_4px_rgba(196,181,253,0.8)]" />
      </div>

      {/* SVG Robot */}
      <div className="relative mx-auto flex h-64 w-64 items-center justify-center">
        <svg
          role="img"
          aria-label="AquaBot robot"
          viewBox="0 0 140 160"
          className="animate-bot-glow animate-bot-bob h-44 w-44 drop-shadow-[0_0_28px_rgba(167,139,250,0.6)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c4b5fd" />
              <stop offset="60%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
            <linearGradient id="visorGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
            <linearGradient id="legGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#5b21b6" />
            </linearGradient>
            <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
            <filter id="botBloom">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Antenna */}
          <line x1="70" y1="10" x2="70" y2="26" stroke="#d8b4fe" strokeWidth="3" strokeLinecap="round" />
          <circle cx="70" cy="8" r="5.5" fill="#f0abfc" filter="url(#botBloom)" />

          {/* Body */}
          <rect x="26" y="26" width="88" height="68" rx="20" fill="url(#bodyGrad)" />

          {/* Body sheen */}
          <rect x="34" y="30" width="40" height="18" rx="9" fill="rgba(255,255,255,0.08)" />

          {/* Visor frame */}
          <rect x="34" y="40" width="72" height="36" rx="14" fill="rgba(0,0,0,0.3)" />
          <rect x="38" y="44" width="64" height="28" rx="12" fill="url(#visorGrad)" opacity="0.85" />

          {/* Eyes */}
          <circle cx="58" cy="58" r="7" fill="#0b0716" />
          <circle cx="82" cy="58" r="7" fill="#0b0716" />
          <circle cx="58" cy="58" r="4.5" fill="url(#eyeGlow)" filter="url(#botBloom)" />
          <circle cx="82" cy="58" r="4.5" fill="url(#eyeGlow)" filter="url(#botBloom)" />
          <circle cx="60" cy="56" r="1.8" fill="white" opacity="0.9" />
          <circle cx="84" cy="56" r="1.8" fill="white" opacity="0.9" />

          {/* Mouth / status bar */}
          <rect x="52" y="80" width="36" height="5" rx="2.5" fill="rgba(0,0,0,0.3)" />
          <rect x="52" y="80" width="22" height="5" rx="2.5" fill="#34d399" opacity="0.8" />

          {/* Arms */}
          <rect x="8" y="34" width="18" height="10" rx="5" fill="url(#legGrad)" />
          <rect x="114" y="34" width="18" height="10" rx="5" fill="url(#legGrad)" />
          <circle cx="10" cy="39" r="4" fill="#c4b5fd" opacity="0.4" />
          <circle cx="130" cy="39" r="4" fill="#c4b5fd" opacity="0.4" />

          {/* Legs */}
          <rect x="44" y="96" width="18" height="22" rx="7" fill="url(#legGrad)" />
          <rect x="78" y="96" width="18" height="22" rx="7" fill="url(#legGrad)" />

          {/* Foot / thruster */}
          <rect x="40" y="116" width="26" height="10" rx="5" fill="#5b21b6" />
          <rect x="74" y="116" width="26" height="10" rx="5" fill="#5b21b6" />

          {/* Water effect at base */}
          <path
            d="M28 138 Q 42 130 56 138 T 84 138 T 112 138"
            stroke="#67e8f9"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M20 148 Q 36 140 52 148 T 88 148 T 120 148"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />

          {/* Sensor dots on body */}
          <circle cx="40" cy="70" r="3" fill="#34d399" opacity="0.8" filter="url(#botBloom)" />
          <circle cx="100" cy="70" r="3" fill="#f0abfc" opacity="0.9" filter="url(#botBloom)" />
        </svg>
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
