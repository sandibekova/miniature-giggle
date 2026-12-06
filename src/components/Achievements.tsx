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

// Constellation layout: 5 nodes on a 3-column grid
// col-start:  1   3   2   1   3
// row-start:  1   1   2   3   3
const GRID_POSITIONS = [
  { col: '1', row: '1', colSpan: false },
  { col: '3', row: '1', colSpan: false },
  { col: '2', row: '2', colSpan: false },
  { col: '1', row: '3', colSpan: false },
  { col: '3', row: '3', colSpan: false },
];

// SVG path connecting the 5 stars (percentage coords within viewBox 0 0 900 660)
const STAR_CENTERS = [
  { x: 150, y: 108 },  // card 0: col1 row1
  { x: 750, y: 108 },  // card 1: col3 row1
  { x: 450, y: 330 },  // card 2: col2 row2
  { x: 150, y: 552 },  // card 3: col1 row3
  { x: 750, y: 552 },  // card 4: col3 row3
];

const CONNECTIONS = [
  [0, 1],
  [0, 2],
  [1, 2],
  [2, 3],
  [2, 4],
  [3, 4],
];

function ConstellationSVG() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 900 660"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(216,180,254,0.5)" />
          <stop offset="100%" stopColor="rgba(240,171,252,0.2)" />
        </linearGradient>
      </defs>
      {CONNECTIONS.map(([a, b], i) => (
        <line
          key={i}
          x1={STAR_CENTERS[a].x}
          y1={STAR_CENTERS[a].y}
          x2={STAR_CENTERS[b].x}
          y2={STAR_CENTERS[b].y}
          stroke="url(#lineGrad)"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.55"
        />
      ))}
      {STAR_CENTERS.map((s, i) => (
        <g key={i}>
          <circle cx={s.x} cy={s.y} r="5" fill="rgba(240,171,252,0.9)"
            filter="url(#starGlow)" />
          <circle cx={s.x} cy={s.y} r="10" fill="rgba(216,180,254,0.1)" />
        </g>
      ))}
      <defs>
        <filter id="starGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}

function CardBadge({ image, alt }: { image: string; alt: string }) {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-violet-400/20">
      <img
        src={image}
        alt={alt}
        className="h-24 w-full object-contain bg-[#0a0620] p-2"
      />
    </div>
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
  const pos = GRID_POSITIONS[index];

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
      className={`constellation-card glass-panel relative cursor-pointer rounded-2xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/80 sm:p-6 ${
        open ? 'is-open' : ''
      }`}
      style={{
        gridColumnStart: pos.col,
        gridRowStart: pos.row,
      }}
    >
      <span
        aria-hidden="true"
        className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-fuchsia-300/90 shadow-[0_0_8px_rgba(240,171,252,1)]"
      />
      <span
        aria-hidden="true"
        className="absolute right-7 top-8 h-1 w-1 rounded-full bg-violet-200/60"
      />

      <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500/35 to-fuchsia-500/25 text-fuchsia-200 shadow-[0_0_18px_rgba(168,85,247,0.3)]">
        <Icon size={22} aria-hidden="true" />
      </div>

      <h3 className="pr-4 text-sm font-bold leading-snug text-white sm:text-[0.95rem]">
        {card.title}
      </h3>

      <div className="card-detail">
        <div>
          {card.image && <CardBadge image={card.image} alt={card.title} />}
          <p className="pt-3 text-xs leading-relaxed text-violet-200/90 sm:text-sm">
            {card.detail}
          </p>
          {card.cert && (
            <a
              href={card.cert}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-fuchsia-200 transition-colors hover:border-fuchsia-400/60 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-fuchsia-400"
            >
              <ExternalLink size={11} aria-hidden="true" />
              Certificate
            </a>
          )}
        </div>
      </div>

      <span
        aria-hidden="true"
        className={`mt-4 inline-block h-4 w-4 rounded-sm text-fuchsia-300/70 transition-transform duration-300 select-none ${
          open ? 'rotate-45' : ''
        }`}
        style={{ fontSize: '1.1rem', lineHeight: 1 }}
      >
        +
      </span>
    </article>
  );
}

export default function Achievements() {
  const { t } = useLanguage();
  return (
    <section id="achievements" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={t.achievements.title} subtitle={t.achievements.subtitle} />

        <p className="reveal mb-10 text-center text-xs uppercase tracking-[0.22em] text-violet-300/60">
          {t.achievements.hint}
        </p>

        {/* Mobile: simple column */}
        <div className="reveal grid gap-5 sm:hidden">
          {t.achievements.cards.map((card) => (
            <article
              key={card.title}
              role="button"
              tabIndex={0}
              aria-expanded={false}
              onClick={(e) => {
                const el = e.currentTarget;
                el.classList.toggle('is-open');
                el.setAttribute(
                  'aria-expanded',
                  el.classList.contains('is-open') ? 'true' : 'false'
                );
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  const el = e.currentTarget;
                  el.classList.toggle('is-open');
                }
              }}
              className="constellation-card glass-panel relative cursor-pointer rounded-2xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/80"
            >
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500/35 to-fuchsia-500/25 text-fuchsia-200">
                {(() => {
                  const Icon = ICONS[card.icon];
                  return <Icon size={20} aria-hidden="true" />;
                })()}
              </div>
              <h3 className="pr-4 text-sm font-bold leading-snug text-white">{card.title}</h3>
              <div className="card-detail">
                <div>
                  {card.image && (
                    <div className="mb-3 mt-3 overflow-hidden rounded-xl border border-violet-400/20">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="h-24 w-full object-contain bg-[#0a0620] p-2"
                      />
                    </div>
                  )}
                  <p className="pt-2 text-xs leading-relaxed text-violet-200/90">{card.detail}</p>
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
              </div>
              <span aria-hidden="true" className="mt-3 inline-block text-fuchsia-300/70 select-none">+</span>
            </article>
          ))}
        </div>

        {/* Desktop: constellation 3-column grid */}
        <div className="reveal relative hidden grid-cols-3 gap-6 sm:grid">
          <ConstellationSVG />
          {t.achievements.cards.map((card, i) => (
            <AchievCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
