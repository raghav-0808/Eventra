import { ArrowLeft, CalendarClock, GraduationCap, MapPin, Ticket, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge, Button, EventPoster, Skeleton } from '../components/common/index.js';
import { getEventById } from '../services/events.service.js';

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    getEventById(id, controller.signal)
      .then((found) => {
        setEvent(found);
        setLoading(false);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setEvent(null);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <Skeleton className="h-5 w-28" />
        <Skeleton tinted className="mt-6 h-72 w-full rounded-3xl" />
        <Skeleton className="mt-6 h-10 w-2/3" />
        <Skeleton className="mt-3 h-5 w-full" />
      </div>
    );
  }

  if (!event) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <div className="rounded-3xl border border-[#303030] bg-[#171717] px-8 py-12">
          <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#FF3864] uppercase">
            Event Unavailable
          </p>
          <h1 className="font-display mt-3 text-2xl font-bold text-white">
            We couldn’t find that event pass
          </h1>
          <p className="mt-2 text-sm text-[#A3A3A3]">
            It may have been removed or the link may be incorrect.
          </p>
          <Link
            to="/events"
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl border border-[#B6FF00] bg-[#B6FF00] px-5 text-sm font-semibold text-[#080808] transition hover:bg-[#C6FF33]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Events
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#080808] text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#A3A3A3] transition hover:text-[#B6FF00]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All events
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left main column */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-[#303030] bg-[#171717]">
              <div className="relative h-64 w-full border-b border-[#303030] sm:h-80">
                <EventPoster theme={event.posterTheme} />
                <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">
                  <Badge tone="surface">{event.category}</Badge>
                  <Badge tone={event.availabilityTone} dot>
                    {event.availability}
                  </Badge>
                  {event.campusName && (
                    <Badge tone="cyan">
                      <GraduationCap className="h-3 w-3" aria-hidden="true" />
                      {event.campusName}
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-4 left-5 font-mono text-xs tracking-[0.14em] text-[#A3A3A3]">
                  PASS SERIAL · {event.serial}
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                  {event.title}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#A3A3A3]">
                  {event.description}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#303030] pt-6 sm:grid-cols-3">
                  <div className="rounded-2xl border border-[#303030] bg-[#202020] p-4">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.1em] text-[#B6FF00] uppercase">
                      <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                      Schedule
                    </span>
                    <p className="mt-2 text-sm font-semibold text-white">
                      {event.month} {event.day} · {event.time}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#303030] bg-[#202020] p-4">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.1em] text-[#00E5FF] uppercase">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Venue
                    </span>
                    <p className="mt-2 text-sm font-semibold text-white">{event.venue}</p>
                    <p className="text-xs text-[#A3A3A3]">{event.city}</p>
                  </div>

                  <div className="rounded-2xl border border-[#303030] bg-[#202020] p-4">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.1em] text-[#A3A3A3] uppercase">
                      <User className="h-3.5 w-3.5" aria-hidden="true" />
                      Organizer
                    </span>
                    <p className="mt-2 text-sm font-semibold text-white">{event.organizer}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right ticket-tier panel */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 overflow-hidden rounded-3xl border border-[#303030] bg-[#171717] p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-[0.1em] text-[#B6FF00] uppercase">
                  Pass Tiers
                </span>
                <span className="font-display text-2xl font-bold text-white tabular-nums">
                  {event.priceLabel}
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {(event.ticketTiers ?? []).map((tier) => (
                  <div
                    key={tier.name}
                    className="rounded-2xl border border-[#303030] bg-[#202020] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-white">{tier.name}</p>
                      <p className="font-mono text-sm font-semibold text-[#B6FF00] tabular-nums">
                        {tier.price}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-[#A3A3A3]">{tier.note}</p>
                  </div>
                ))}
              </div>

              <div className="my-6 ticket-perforation w-full" />

              <Button
                variant="primary"
                size="lg"
                fullWidth
                leftIcon={Ticket}
                disabled
                title="Ticket booking checkout will be wired to the backend in the next phase"
              >
                Book Tickets (Next Phase)
              </Button>
              <p className="mt-3 text-center text-xs text-[#A3A3A3]">
                Preview event page — booking and payment checkout are not connected yet.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
