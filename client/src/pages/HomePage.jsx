import {
  ArrowRight,
  CalendarDays,
  GraduationCap,
  Layers,
  Plus,
  QrCode,
  ShieldCheck,
  Ticket,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Badge,
  CategoryCard,
  EventCard,
  EventCardSkeleton,
  HeroPassStack,
  SearchBar,
} from '../components/common/index.js';
import { getHealthStatus } from '../services/api.js';
import { getLandingPageData } from '../services/events.service.js';

const WHY_EVENTRA = [
  {
    icon: QrCode,
    title: 'Instant digital passes',
    description:
      'Clean ticket-stub passes ready for rapid gate check-in with clear zones, dates, and serials.',
    accent: 'text-[#B6FF00] border-[#B6FF00]/25 bg-[#B6FF00]/10',
  },
  {
    icon: GraduationCap,
    title: 'Made for campuses & cities',
    description:
      'From 36-hour hackathons and cultural fests to stadium concerts, labs, and weekend runs.',
    accent: 'text-[#00E5FF] border-[#00E5FF]/25 bg-[#00E5FF]/10',
  },
  {
    icon: ShieldCheck,
    title: 'Verified organizers',
    description:
      'Structured event pages with honest availability states, organizer details, and clear pricing.',
    accent: 'text-white border-[#303030] bg-[#202020]',
  },
  {
    icon: Layers,
    title: 'Built to scale with you',
    description:
      'API-ready architecture designed to move effortlessly from small meetups to arena launches.',
    accent: 'text-[#B6FF00] border-[#B6FF00]/25 bg-[#B6FF00]/10',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [apiStatus, setApiStatus] = useState({ state: 'checking', database: null });
  const [landingData, setLandingData] = useState({
    categories: [],
    featuredEvents: [],
    upcomingEvents: [],
    collegeEvents: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    getHealthStatus(controller.signal)
      .then((response) => {
        setApiStatus({
          state: 'online',
          database: response?.data?.database ?? 'unknown',
        });
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setApiStatus({ state: 'offline', database: null });
        }
      });

    getLandingPageData(controller.signal)
      .then((data) => {
        setLandingData({ ...data, loading: false, error: null });
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setLandingData((prev) => ({
            ...prev,
            loading: false,
            error: 'Unable to load events right now.',
          }));
        }
      });

    return () => controller.abort();
  }, []);

  const handleSearch = ({ q, city, date }) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (city) params.set('city', city);
    if (date && date !== 'any') params.set('date', date);

    const search = params.toString();
    navigate(`/events${search ? `?${search}` : ''}`);
  };

  return (
    <div className="bg-[#080808] text-white">
      {/* 1 & 2. Hero section with main heading, tagline & pass stack */}
      <section className="eventra-hero-wash relative overflow-hidden border-b border-[#303030]">
        <div className="eventra-grid-pattern pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]" />

        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#B6FF00]">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Public Events · Live Passes</span>
              </div>

              <h1 className="font-display mt-6 text-4xl leading-[1.06] font-bold tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.6rem]">
                Where the city’s best{' '}
                <span className="text-[#B6FF00]">live moments</span> find their crowd.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
                Discover college fests, hackathons, concerts, workshops, and sports nights — all
                in one sleek, pass-first ticketing platform.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/events"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#B6FF00] bg-[#B6FF00] px-5 text-sm font-semibold text-[#080808] transition-all duration-200 hover:bg-[#C6FF33] hover:shadow-[var(--shadow-glow-lime)]"
                >
                  Explore Events
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/organizer/register"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#303030] bg-[#202020] px-5 text-sm font-medium text-white transition-all duration-200 hover:border-[#00E5FF]/55 hover:text-[#00E5FF] hover:shadow-[var(--shadow-glow-cyan)]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Host an Event
                </Link>
              </div>

              <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-[#303030] pt-6">
                <div>
                  <dt className="font-mono text-[10px] font-medium tracking-[0.1em] text-[#A3A3A3] uppercase">
                    Categories
                  </dt>
                  <dd className="font-display mt-1 text-2xl font-bold text-white tabular-nums">
                    06
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-medium tracking-[0.1em] text-[#A3A3A3] uppercase">
                    Live Listings
                  </dt>
                  <dd className="font-display mt-1 text-2xl font-bold text-[#B6FF00] tabular-nums">
                    550+
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-medium tracking-[0.1em] text-[#A3A3A3] uppercase">
                    API Status
                  </dt>
                  <dd className="mt-1.5">
                    <Badge
                      tone={
                        apiStatus.state === 'online'
                          ? 'lime'
                          : apiStatus.state === 'offline'
                            ? 'cyan'
                            : 'neutral'
                      }
                      dot
                    >
                      {apiStatus.state === 'online'
                        ? 'Online'
                        : apiStatus.state === 'offline'
                          ? 'Demo Mode'
                          : 'Checking'}
                    </Badge>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <HeroPassStack />
            </div>
          </div>

          {/* 3. Search events section */}
          <div id="search" className="mt-12 lg:mt-14">
            <SearchBar onSearch={handleSearch} />
            <div className="mt-3 flex flex-wrap items-center gap-2 px-1 text-xs text-[#A3A3A3]">
              <span>Quick jump:</span>
              <Link
                to="/events?category=concert"
                className="rounded-full border border-[#303030] bg-[#171717] px-2.5 py-0.5 transition hover:border-[#B6FF00]/50 hover:text-[#B6FF00]"
              >
                Concerts
              </Link>
              <Link
                to="/events?category=hackathon"
                className="rounded-full border border-[#303030] bg-[#171717] px-2.5 py-0.5 transition hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
              >
                Hackathons
              </Link>
              <Link
                to="/events?college=true"
                className="rounded-full border border-[#303030] bg-[#171717] px-2.5 py-0.5 transition hover:border-[#B6FF00]/50 hover:text-[#B6FF00]"
              >
                College Fests
              </Link>
              <Link
                to="/events?category=workshop"
                className="rounded-full border border-[#303030] bg-[#171717] px-2.5 py-0.5 transition hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
              >
                Workshops
              </Link>
            </div>
          </div>
        </div>
      </section>

      {landingData.error && (
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#FF3864]/35 bg-[#FF3864]/10 px-5 py-4 text-sm text-[#FF3864]">
            {landingData.error}
          </div>
        </div>
      )}

      {/* 4. Popular event categories */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#B6FF00] uppercase">
              Popular Categories
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
              Explore by event format
            </h2>
          </div>

          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B6FF00] transition hover:text-[#C6FF33]"
          >
            View all events
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {landingData.categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              to={`/events?category=${encodeURIComponent(category.slug)}`}
            />
          ))}
        </div>
      </section>

      {/* 5. Featured events */}
      <section id="featured" className="border-t border-[#303030] bg-[#101010]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#B6FF00] uppercase">
                Editor’s Picks
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                Featured events
              </h2>
            </div>

            <Link
              to="/events?featured=true"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B6FF00] transition hover:text-[#C6FF33]"
            >
              See all featured
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {landingData.loading
              ? Array.from({ length: 3 }).map((_, idx) => <EventCardSkeleton key={idx} />)
              : landingData.featuredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    actionTo={`/events/${event.id}`}
                    notchClassName="bg-[#101010]"
                  />
                ))}
          </div>
        </div>
      </section>

      {/* 6. Upcoming events */}
      <section id="upcoming" className="border-t border-[#303030] bg-[#080808]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#00E5FF] uppercase">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                On the Calendar
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                Upcoming events
              </h2>
            </div>

            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00E5FF] transition hover:text-white"
            >
              Browse full schedule
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {landingData.loading
              ? Array.from({ length: 3 }).map((_, idx) => <EventCardSkeleton key={idx} />)
              : landingData.upcomingEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    actionTo={`/events/${event.id}`}
                    notchClassName="bg-[#080808]"
                  />
                ))}
          </div>
        </div>
      </section>

      {/* 7. College events spotlight */}
      <section id="college" className="border-t border-[#303030] bg-[#101010]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#00E5FF] uppercase">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                Campus Hub
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                College events &amp; hackathons
              </h2>
              <p className="mt-2 text-sm text-[#A3A3A3]">
                Discover cultural fests, robotics expos, inter-university tournaments, and 36-hour
                build sprints hosted on campuses near you.
              </p>
            </div>

            <Link
              to="/events?college=true"
              className="inline-flex h-10.5 shrink-0 items-center gap-2 rounded-xl border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-4.5 text-sm font-medium text-[#00E5FF] transition-all duration-200 hover:border-[#00E5FF] hover:bg-[#00E5FF]/15 hover:shadow-[var(--shadow-glow-cyan)]"
            >
              All college events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {landingData.loading
              ? Array.from({ length: 3 }).map((_, idx) => <EventCardSkeleton key={idx} />)
              : landingData.collegeEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    actionTo={`/events/${event.id}`}
                    notchClassName="bg-[#101010]"
                    showCampusBadge
                  />
                ))}
          </div>
        </div>
      </section>

      {/* 8. Why choose Eventra */}
      <section id="why-eventra" className="border-t border-[#303030] bg-[#080808]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#B6FF00] uppercase">
              Why Choose Eventra
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
              Engineered for effortless discovery and fast entry.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              No cluttered listing walls or confusing checkout steps — just crisp event details,
              transparent pricing, and reliable digital passes.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_EVENTRA.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#303030] bg-[#171717] p-6 transition-all duration-200 hover:border-[#B6FF00]/45"
                >
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${item.accent}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-5 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Organizer registration CTA */}
      <section id="organizers" className="mx-auto max-w-7xl px-4 pt-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#303030] bg-[#171717] px-6 py-12 text-white shadow-[var(--shadow-card)] sm:px-10 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#B6FF00]/[0.08] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#00E5FF]/[0.05] blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#202020] px-3 py-1 font-mono text-[11px] font-medium text-[#B6FF00]">
                <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                FOR ORGANIZERS &amp; CAMPUS CLUBS
              </div>
              <h2 className="font-display mt-4 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Ready to sell out your next event?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
                Publish concerts, college fests, hackathons, or workshops in minutes. Manage ticket
                tiers, track attendees, and run smoother check-ins from one clean dashboard.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                to="/organizer/register"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#B6FF00] bg-[#B6FF00] px-6 text-sm font-semibold text-[#080808] transition-all duration-200 hover:bg-[#C6FF33] hover:shadow-[var(--shadow-glow-lime)]"
              >
                Register as Organizer
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/events"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#303030] bg-[#202020] px-6 text-sm font-medium text-white transition-all duration-200 hover:border-[#B6FF00]/50 hover:shadow-[0_0_20px_-8px_rgba(182,255,0,0.4)]"
              >
                Explore Live Listings
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
