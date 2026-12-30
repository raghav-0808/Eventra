import { FilterX } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Badge,
  Button,
  EventCard,
  EventCardSkeleton,
  SearchBar,
} from '../components/common/index.js';
import { getCategories, getEvents } from '../services/events.service.js';

export default function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const q = searchParams.get('q') ?? '';
  const city = searchParams.get('city') ?? '';
  const date = searchParams.get('date') ?? 'any';
  const category = searchParams.get('category') ?? 'all';
  const featured = searchParams.get('featured') === 'true';
  const college = searchParams.get('college') === 'true';

  const initialSearchValues = useMemo(() => ({ q, city, date }), [q, city, date]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    Promise.all([
      getCategories(controller.signal),
      getEvents(
        {
          q,
          city,
          date,
          category,
          featured: featured || undefined,
          college: college || undefined,
        },
        controller.signal
      ),
    ])
      .then(([categoryList, eventList]) => {
        setCategories(categoryList);
        setEvents(eventList);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError('Unable to load events right now.');
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [q, city, date, category, featured, college]);

  const handleSearch = (values) => {
    const next = new URLSearchParams(searchParams);
    if (values.q) next.set('q', values.q);
    else next.delete('q');

    if (values.city) next.set('city', values.city);
    else next.delete('city');

    if (values.date && values.date !== 'any') next.set('date', values.date);
    else next.delete('date');

    setSearchParams(next);
  };

  const setCategoryFilter = (slug) => {
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next);
  };

  const toggleFlag = (key) => {
    const next = new URLSearchParams(searchParams);
    if (next.get(key) === 'true') next.delete(key);
    else next.set(key, 'true');
    setSearchParams(next);
  };

  const clearFilters = () => setSearchParams(new URLSearchParams());

  const hasActiveFilters = Boolean(q || city || date !== 'any' || category !== 'all' || featured || college);

  return (
    <div className="bg-[#080808] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#303030] pb-8 md:flex-row md:items-end">
          <div>
            <Badge tone="lime" dot>
              Demo Listing Catalog
            </Badge>
            <h1 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              {college
                ? 'College Events & Hackathons'
                : featured
                  ? 'Featured Events'
                  : 'Explore Events'}
            </h1>
            <p className="mt-2 text-sm text-[#A3A3A3]">
              Powered by structured mock data through an API-ready service layer.
            </p>
          </div>

          <p className="font-mono text-xs text-[#A3A3A3] tabular-nums">
            {loading ? 'Loading...' : `${events.length} event${events.length === 1 ? '' : 's'} found`}
          </p>
        </div>

        {/* Search */}
        <div className="mt-8">
          <SearchBar initialValues={initialSearchValues} onSearch={handleSearch} />
        </div>

        {/* Filter chips */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
              category === 'all'
                ? 'border-[#B6FF00] bg-[#B6FF00] text-[#080808]'
                : 'border-[#303030] bg-[#171717] text-[#A3A3A3] hover:border-[#B6FF00]/45 hover:text-white'
            }`}
          >
            All Categories
          </button>

          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setCategoryFilter(cat.slug)}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                category === cat.slug
                  ? 'border-[#B6FF00] bg-[#B6FF00] text-[#080808]'
                  : 'border-[#303030] bg-[#171717] text-[#A3A3A3] hover:border-[#B6FF00]/45 hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}

          <button
            type="button"
            onClick={() => toggleFlag('featured')}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
              featured
                ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                : 'border-[#303030] bg-[#171717] text-[#A3A3A3] hover:border-[#00E5FF]/50 hover:text-white'
            }`}
          >
            Featured Only
          </button>

          <button
            type="button"
            onClick={() => toggleFlag('college')}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
              college
                ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                : 'border-[#303030] bg-[#171717] text-[#A3A3A3] hover:border-[#00E5FF]/50 hover:text-white'
            }`}
          >
            College Only
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#FF3864]/35 bg-[#FF3864]/10 px-3.5 py-1.5 text-xs font-medium text-[#FF3864] transition hover:bg-[#FF3864]/20"
            >
              <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>

        {/* Results */}
        {error && (
          <div className="mt-8 rounded-2xl border border-[#FF3864]/35 bg-[#FF3864]/10 px-5 py-4 text-sm text-[#FF3864]">
            {error}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, idx) => <EventCardSkeleton key={idx} />)
            : events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  actionTo={`/events/${event.id}`}
                  showCampusBadge={event.isCollegeEvent}
                />
              ))}
        </div>

        {!loading && !error && events.length === 0 && (
          <div className="mt-10 rounded-3xl border border-[#303030] bg-[#171717] px-6 py-16 text-center">
            <h2 className="font-display text-xl font-bold text-white">No matching events</h2>
            <p className="mt-2 text-sm text-[#A3A3A3]">
              Try adjusting your search keywords, city, or selected category filter.
            </p>
            <div className="mt-6">
              <Button variant="primary" onClick={clearFilters}>
                Reset Filters
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
