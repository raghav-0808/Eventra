import {
  ArrowUpRight,
  Code2,
  Compass,
  GraduationCap,
  Music2,
  Trophy,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CATEGORY_ICONS = {
  concert: Music2,
  concerts: Music2,
  hackathon: Code2,
  hackathons: Code2,
  college: GraduationCap,
  workshop: Wrench,
  workshops: Wrench,
  sports: Trophy,
  other: Compass,
};

const TONE_STYLES = {
  lime: {
    iconWrap: 'bg-[#B6FF00]/10 text-[#B6FF00] border-[#B6FF00]/25',
    hover: 'hover:border-[#B6FF00]/55 hover:shadow-[0_0_24px_-12px_rgba(182,255,0,0.4)]',
    arrowHover: 'group-hover:text-[#B6FF00]',
  },
  cyan: {
    iconWrap: 'bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/25',
    hover: 'hover:border-[#00E5FF]/55 hover:shadow-[0_0_24px_-12px_rgba(0,229,255,0.4)]',
    arrowHover: 'group-hover:text-[#00E5FF]',
  },
  error: {
    iconWrap: 'bg-[#FF3864]/10 text-[#FF3864] border-[#FF3864]/25',
    hover: 'hover:border-[#FF3864]/50 hover:shadow-[0_0_24px_-12px_rgba(255,56,100,0.35)]',
    arrowHover: 'group-hover:text-[#FF3864]',
  },
  neutral: {
    iconWrap: 'bg-[#202020] text-white border-[#303030]',
    hover: 'hover:border-[#B6FF00]/45 hover:shadow-[0_0_22px_-12px_rgba(182,255,0,0.3)]',
    arrowHover: 'group-hover:text-[#B6FF00]',
  },
};

export default function CategoryCard({ category, href, to }) {
  const Icon = CATEGORY_ICONS[category.slug ?? category.id] ?? Compass;
  const tone = TONE_STYLES[category.tone] ?? TONE_STYLES.neutral;
  const countLabel =
    typeof category.eventCount === 'number' ? `${category.eventCount} events` : category.count;

  const classes = [
    'group relative flex flex-col justify-between rounded-2xl border border-[#303030] bg-[#171717] p-5',
    'shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1C1C1C]',
    tone.hover,
  ].join(' ');

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${tone.iconWrap}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>

        <span className="inline-flex items-center gap-1 rounded-full border border-[#303030] bg-[#202020] px-2.5 py-1 font-mono text-[10px] font-medium text-[#A3A3A3] tabular-nums">
          {countLabel}
          <ArrowUpRight
            className={`h-3 w-3 text-[#A3A3A3] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${tone.arrowHover}`}
          />
        </span>
      </div>

      <div className="mt-5">
        <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-white transition-colors group-hover:text-[#B6FF00]">
          {category.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">{category.tagline}</p>
      </div>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return <div className={classes}>{content}</div>;
}
