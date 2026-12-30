import { CalendarClock, GraduationCap, MapPin, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from './Badge.jsx';
import Button from './Button.jsx';
import EventPoster from './EventPoster.jsx';

export default function EventCard({
  event,
  actionDisabled = true,
  actionLabel = 'View Pass',
  actionTo,
  notchClassName = 'bg-[#080808]',
  showCampusBadge = false,
}) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#171717] shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-[#B6FF00]/55 hover:shadow-[var(--shadow-card-hover)]">
      {/* Poster header with date stamp */}
      <div className="relative h-48 w-full overflow-hidden border-b border-[#303030]/80">
        <EventPoster
          theme={event.posterTheme}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Top-left category & featured badge */}
        <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
          <Badge tone="surface">{event.category}</Badge>
          {event.featured && (
            <span className="rounded-full bg-[#B6FF00] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.06em] text-[#080808] uppercase">
              Featured
            </span>
          )}
          {showCampusBadge && event.campusName && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#00E5FF]/35 bg-[#080808]/85 px-2.5 py-0.5 text-[10px] font-medium text-[#00E5FF] backdrop-blur-sm">
              <GraduationCap className="h-3 w-3" aria-hidden="true" />
              {event.campusName}
            </span>
          )}
        </div>

        {/* Floating calendar date stamp */}
        <div className="absolute top-4 right-4 flex w-13 flex-col items-center rounded-xl border border-[#303030] bg-[#202020]/95 px-2 py-1.5 text-center backdrop-blur-sm">
          <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#B6FF00] uppercase">
            {event.month}
          </span>
          <span className="font-display text-lg leading-tight font-bold text-white tabular-nums">
            {event.day}
          </span>
        </div>

        {/* Serial code */}
        <div className="absolute bottom-3 left-4 font-mono text-[10px] font-medium tracking-[0.12em] text-[#A3A3A3]">
          PASS · {event.serial}
        </div>
      </div>

      {/* Event body */}
      <div className="flex flex-1 flex-col px-5 pt-4 pb-4">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-xs font-medium text-[#A3A3A3]">by {event.organizer}</span>
          <Badge tone={event.availabilityTone} dot>
            {event.availability}
          </Badge>
        </div>

        <h3 className="font-display mt-2.5 line-clamp-2 text-[17px] leading-snug font-semibold tracking-[-0.02em] text-white transition-colors group-hover:text-[#B6FF00]">
          {actionTo ? (
            <Link to={actionTo} className="focus:outline-none focus-visible:underline">
              {event.title}
            </Link>
          ) : (
            event.title
          )}
        </h3>

        <div className="mt-3.5 space-y-2 text-xs text-[#A3A3A3]">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#00E5FF]" aria-hidden="true" />
            <span className="truncate">
              {event.venue}, {event.city}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-[#A3A3A3]" aria-hidden="true" />
            <span className="tabular-nums">
              {event.month} {event.day} · {event.time}
            </span>
          </div>
        </div>
      </div>

      {/* Signature ticket-stub perforated divider with side notches */}
      <div className="relative flex items-center px-5">
        <span
          aria-hidden="true"
          className={`absolute -left-2.5 h-5 w-5 rounded-full border border-[#303030] ${notchClassName}`}
        />
        <div className="ticket-perforation w-full" />
        <span
          aria-hidden="true"
          className={`absolute -right-2.5 h-5 w-5 rounded-full border border-[#303030] ${notchClassName}`}
        />
      </div>

      {/* Stub footer */}
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <div>
          <p className="text-[11px] font-medium tracking-[0.02em] text-[#A3A3A3]">
            {event.priceNote}
          </p>
          <p className="font-display text-lg leading-tight font-bold text-white tabular-nums">
            {event.priceLabel}
          </p>
        </div>

        {actionTo ? (
          <Link
            to={actionTo}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#B6FF00]/30 bg-[#B6FF00]/10 px-3.5 text-xs font-medium text-[#B6FF00] transition-all duration-200 hover:border-[#B6FF00] hover:bg-[#B6FF00] hover:text-[#080808] hover:shadow-[var(--shadow-glow-lime)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B6FF00]/30"
          >
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            {actionLabel}
          </Link>
        ) : (
          <Button
            variant="limeSoft"
            size="sm"
            leftIcon={Ticket}
            disabled={actionDisabled}
            title={actionDisabled ? 'Ticket booking will be enabled in the next phase' : undefined}
          >
            {actionLabel}
          </Button>
        )}
      </div>
    </article>
  );
}
