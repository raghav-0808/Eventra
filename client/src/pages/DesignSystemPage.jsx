import { AlertCircle, ArrowRight, CheckCircle2, Plus, Ticket } from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  Button,
  CategoryCard,
  CategoryCardSkeleton,
  EventCard,
  EventCardSkeleton,
  SearchBar,
  SearchBarSkeleton,
} from '../components/common/index.js';
import { EVENT_CATEGORIES, MOCK_EVENTS } from '../data/events.mock.js';

const COLOR_SWATCHES = [
  { name: 'Main Background', hex: '#080808', className: 'bg-[#080808] border border-[#303030]' },
  { name: 'Secondary Bg', hex: '#101010', className: 'bg-[#101010] border border-[#303030]' },
  { name: 'Card Surface', hex: '#171717', className: 'bg-[#171717] border border-[#303030]' },
  { name: 'Elevated Panel', hex: '#202020', className: 'bg-[#202020] border border-[#303030]' },
  { name: 'Neon Lime', hex: '#B6FF00', className: 'bg-[#B6FF00]' },
  { name: 'Neon Cyan', hex: '#00E5FF', className: 'bg-[#00E5FF]' },
  { name: 'Error / Alert', hex: '#FF3864', className: 'bg-[#FF3864]' },
  { name: 'Main Text', hex: '#FFFFFF', className: 'bg-white' },
  { name: 'Secondary Text', hex: '#A3A3A3', className: 'bg-[#A3A3A3]' },
  { name: 'Border Line', hex: '#303030', className: 'bg-[#303030]' },
];

export default function DesignSystemPage() {
  const [showSkeletons, setShowSkeletons] = useState(true);

  return (
    <div className="bg-[#080808] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#303030] pb-8 md:flex-row md:items-end">
          <div>
            <Badge tone="lime" dot>
              Design System Specimen
            </Badge>
            <h1 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Eventra Visual Identity Kit
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              Reusable UI components styled in the Black + Neon palette. Toggle below to inspect
              live cards alongside matching loading skeletons.
            </p>
          </div>

          {/* Preview toggle */}
          <div
            role="group"
            aria-label="Preview state toggle"
            className="inline-flex rounded-xl border border-[#303030] bg-[#171717] p-1"
          >
            <button
              type="button"
              onClick={() => setShowSkeletons(false)}
              className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition ${
                !showSkeletons
                  ? 'bg-[#B6FF00] text-[#080808]'
                  : 'text-[#A3A3A3] hover:text-white'
              }`}
            >
              Loaded State
            </button>
            <button
              type="button"
              onClick={() => setShowSkeletons(true)}
              className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition ${
                showSkeletons
                  ? 'bg-[#B6FF00] text-[#080808]'
                  : 'text-[#A3A3A3] hover:text-white'
              }`}
            >
              Skeleton State
            </button>
          </div>
        </div>

        {/* Color tokens */}
        <section className="py-12">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-white">
            Colour Palette
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.hex}
                className="overflow-hidden rounded-2xl border border-[#303030] bg-[#171717] p-2.5"
              >
                <div className={`h-14 w-full rounded-xl ${swatch.className}`} />
                <p className="mt-3 text-xs font-semibold text-white">{swatch.name}</p>
                <p className="font-mono text-[11px] text-[#A3A3A3]">{swatch.hex}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reusable Buttons */}
        <section className="border-t border-[#303030] py-12">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-white">
            Reusable Buttons
          </h2>
          <p className="mt-1 text-sm text-[#A3A3A3]">
            Primary actions use neon lime with black text; secondary actions use dark surfaces with
            subtle neon hover glow.
          </p>

          <div className="mt-6 rounded-2xl border border-[#303030] bg-[#171717] p-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" rightIcon={ArrowRight}>
                Primary
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="limeSoft" leftIcon={Ticket}>
                Lime Soft
              </Button>
              <Button variant="cyanSoft">Cyan Accent</Button>
              <Button variant="outline" leftIcon={Plus}>
                Outline
              </Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#303030] pt-6">
              <Button size="sm" variant="primary">
                Small
              </Button>
              <Button size="md" variant="primary">
                Medium
              </Button>
              <Button size="lg" variant="primary">
                Large
              </Button>
              <Button size="icon" variant="secondary" aria-label="Icon button sample">
                <Ticket className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* Badges & Status states */}
        <section className="border-t border-[#303030] py-12">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-white">
            Badges, Success &amp; Error States
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border border-[#B6FF00]/30 bg-[#B6FF00]/[0.07] p-5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B6FF00]" aria-hidden="true" />
              <div>
                <p className="font-display text-sm font-semibold text-white">Success state</p>
                <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">
                  Used for confirmed passes, active availability indicators, and online status.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-[#FF3864]/35 bg-[#FF3864]/[0.08] p-5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF3864]" aria-hidden="true" />
              <div>
                <p className="font-display text-sm font-semibold text-white">Error state</p>
                <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">
                  Reserved for validation failures, sold-out alerts, and destructive actions.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Badge tone="lime" dot>
              Available
            </Badge>
            <Badge tone="cyan" dot>
              Early bird
            </Badge>
            <Badge tone="error" dot>
              Low seats
            </Badge>
            <Badge tone="neutral" dot>
              Limited
            </Badge>
            <Badge tone="surface">Category Pill</Badge>
          </div>
        </section>

        {/* Search bar */}
        <section className="border-t border-[#303030] py-12">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-white">
            Search Bar
          </h2>
          <div className="mt-5">
            {showSkeletons ? <SearchBarSkeleton /> : <SearchBar actionDisabled />}
          </div>
        </section>

        {/* Category cards */}
        <section className="border-t border-[#303030] py-12">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-white">
            Category Cards
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {showSkeletons
              ? Array.from({ length: 3 }).map((_, idx) => <CategoryCardSkeleton key={idx} />)
              : EVENT_CATEGORIES.slice(0, 3).map((cat) => (
                  <CategoryCard key={cat.id} category={cat} />
                ))}
          </div>
        </section>

        {/* Event cards */}
        <section className="border-t border-[#303030] py-12">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-white">
            Event Cards &amp; Loading Skeletons
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {showSkeletons
              ? Array.from({ length: 3 }).map((_, idx) => <EventCardSkeleton key={idx} />)
              : MOCK_EVENTS.slice(0, 3).map((event) => (
                  <EventCard key={event.id} event={event} actionDisabled />
                ))}
          </div>
        </section>
      </div>
    </div>
  );
}
