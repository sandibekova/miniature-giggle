import { useState } from 'react';
import {
  Blocks,
  ExternalLink,
  Languages,
  Leaf,
  Music,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { AchievementCard } from '@/i18n/content';
import SectionHeading from './SectionHeading';

const ICONS: Record<AchievementCard['icon'], LucideIcon> = {
  trophy: Trophy,
  blocks: Blocks,
  leaf: Leaf,
  languages: Languages,
  music: Music,
};

// More organic constellation positions (percentage based)
const STAR_POSITIONS = [
  { x: 18, y: 12 },   // top left
  { x: 78, y: 18 },   // top right
  { x: 48, y: 42 },   // center
  { x: 22, y: 72 },   // bottom left
  { x: 72, y: 78 },   // bottom right
];

const CONNECTIONS = [
  [0, 2],
  [1, 2],
  [2, 3],
  [2, 4],
  [0, 1],
  [3, 4],
];

function ConstellationBackground() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="constellationLine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(216,180,254,0.45)" />
          <stop offset="100%" stopColor="rgba(240,171,252,0.15)" />
        </linearGradient>
        <filter id="softGlow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Connection lines */}
      {CONNECTIONS.map(([a, b], i) => (
        <line
          key={i}
          x1={STAR_POSITIONS[a].x}
          y1={STAR_POSITIONS[a].y}
          x2={STAR_POSITIONS[b].x}
          y2={STAR_POSITIONS[b].y}
          stroke="url(#constellationLine)"
          strokeWidth="0.35"
          strokeDasharray="1.2 1.8"
          opacity="0.7"
        />
      ))}

      {/* Stars */}
      {STAR_POSITIONS.map((pos, i) => (
        <g key={i}>
          <circle
            cx={pos.x}
            cy={pos.y}
            r="1.8"
            fill="rgba(240,171,252,0.95)"
            filter="url(#softGlow)"
          />
          <circle
            cx={pos.x}
            cy={pos.y}
            r="3.5"
            fill="rgba(216,180,254,0.12)"
          />
        </g>
      ))}
    </svg>
  );
}

function AchievCard({
  card,
  index,
}: {
  card: AchievementCard;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const Icon = ICONS[card.icon];
  const pos = STAR_POSITIONS[index];

  return (
    <article
      role="button"
      tabIndex={0}
      aria-expanded={open}
      onClick={() => setOpen((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setOpen((v) => !v);
        }
      }}
      className={`constellation-card glass-panel absolute cursor-pointer rounded-2xl p-5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/80 sm:p-6 ${
        open ? 'is-open z-20 scale-[1.03]' : 'hover:scale-[1.02]'
      }`}
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        transform: 'translate(-50%, -50%)',
        width: 'min(280px, 42vw)',
      }}
    >
      {/* Small decorative stars on card */}
      <span className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-fuchsia-300/90 shadow-[0_0_10px_rgba(240,171,252,1)]" />
      <span className="absolute right-7 top-8 h-1 w-1 rounded-full bg-violet-200/50" />

      <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500/40 to-fuchsia-500/30 text-fuchsia-100 shadow-[0_0_20px_rgba(168,85,247,0.35)]">
        <Icon size={22} aria-hidden="true" />
      </div>

      <h3 className="pr-5 text-sm font-bold leading-snug text-white sm:text-[0.95rem]">
        {card.title}
      </h3>

      <div className={`card-detail overflow-hidden transition-all duration-300 ${open ? 'max-h-96 mt-3' : 'max-h-0'}`}>
        {card.image && (
          <div className="mb-3 overflow-hidden rounded-xl border border-violet-400/20">
            <img
              src={card.image}
              alt="Award badge"
              className="h-24 w-full object-contain bg-[#0a0620] p-2"
            />
          </div>
        )}
        <p className="text-xs leading-relaxed text-violet-200/90 sm:text-sm">
          {card.detail}
        </p>
        {card.cert && (
          <a
            href={card.cert}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-fuchsia-200 transition-colors hover:border-fuchsia-400/60 hover:text-white"
          >
            <ExternalLink size={11} aria-hidden="true" />
            Certificate
          </a>
        )}
      </div>

      <span
        className={`mt-3 inline-block text-fuchsia-300/70 transition-transform duration-300 select-none ${
          open ? 'rotate-45' : ''
        }`}
      >
        +
      </span>
    </article>
  );
}

export default function Achievements() {
  const { t } = useLanguage();

  return (
    <section id="achievements" className="relative py-24 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={t.achievements.title} subtitle={t.achievements.subtitle} />

        <p className="reveal mb-12 text-center text-xs uppercase tracking-[0.22em] text-violet-300/60">
          {t.achievements.hint}
        </p>

        {/* Mobile version - simple stack */}
        <div className="reveal grid gap-5 sm:hidden">
          {t.achievements.cards.map((card) => (
            <article
              key={card.title}
              className="constellation-card glass-panel relative rounded-2xl p-5"
            >
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500/35 to-fuchsia-500/25 text-fuchsia-200">
                {(() => {
                  const Icon = ICONS[card.icon];
                  return <Icon size={20} aria-hidden="true" />;
                })()}
              </div>
              <h3 className="text-sm font-bold text-white">{card.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-violet-200/90">{card.detail}</p>
            </article>
          ))}
        </div>

        {/* Desktop - Real constellation */}
        <div className="reveal relative hidden sm:block" style={{ height: '620px' }}>
          <ConstellationBackground />
          {t.achievements.cards.map((card, i) => (
            <AchievCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
