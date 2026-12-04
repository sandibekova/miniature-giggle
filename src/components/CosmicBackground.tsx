import { useEffect, useRef, useState } from 'react';

interface Star {
  left: string;
  top: string;
  size: number;
  dur: number;
  delay: number;
}

function makeStars(count: number): Star[] {
  const stars: Star[] = [];
  for (let i = 0; i < count; i += 1) {
    stars.push({
      left: `${(i * 61.8) % 100}%`,
      top: `${(i * 37.7 + 13) % 100}%`,
      size: i % 9 === 0 ? 3 : 2,
      dur: 3 + ((i * 7) % 50) / 10,
      delay: ((i * 13) % 40) / 10,
    });
  }
  return stars;
}

const STARS = makeStars(90);

export default function CosmicBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setOffset(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #07040f 0%, #0d0722 45%, #120a2e 70%, #07040f 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${offset * -0.08}px)` }}
      >
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />
        <div className="aurora-blob aurora-4" />
      </div>
      {STARS.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            ['--dur' as string]: `${s.dur}s`,
            ['--delay' as string]: `${s.delay}s`,
          }}
        />
      ))}
      <span className="shooting-star" style={{ left: '8%', top: '18%', ['--delay' as string]: '2s' }} />
      <span className="shooting-star" style={{ left: '55%', top: '8%', ['--delay' as string]: '6s' }} />
      <span className="shooting-star" style={{ left: '30%', top: '55%', ['--delay' as string]: '11s' }} />
    </div>
  );
}
