import { Calendar, MapPin, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import Button from './Button.jsx';

export default function SearchBar({
  className = '',
  compact = false,
  actionDisabled = false,
  initialValues,
  onSearch,
}) {
  const [query, setQuery] = useState(initialValues?.q ?? '');
  const [city, setCity] = useState(initialValues?.city ?? '');
  const [date, setDate] = useState(initialValues?.date ?? 'any');

  useEffect(() => {
    if (initialValues) {
      setQuery(initialValues.q ?? '');
      setCity(initialValues.city ?? '');
      setDate(initialValues.date ?? 'any');
    }
  }, [initialValues]);

  const isDisabled = actionDisabled || !onSearch;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!onSearch) {
      return;
    }

    onSearch({
      q: query.trim(),
      city: city.trim(),
      date,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Event discovery search bar"
      className={[
        'rounded-2xl border border-[#303030] bg-[#171717] shadow-[var(--shadow-search)] transition-all duration-200 focus-within:border-[#B6FF00]/65 focus-within:ring-4 focus-within:ring-[#B6FF00]/10',
        compact ? 'p-2' : 'p-2.5 md:p-2',
        className,
      ].join(' ')}
    >
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-0">
        {/* Query input */}
        <label className="flex flex-1 items-center gap-3 rounded-xl px-3 py-2.5 md:px-4">
          <Search className="h-4.5 w-4.5 shrink-0 text-[#B6FF00]" aria-hidden="true" />
          <span className="sr-only">Search events</span>
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Concerts, hackathons, workshops..."
            className="w-full bg-transparent text-sm font-medium text-white placeholder:font-normal placeholder:text-[#A3A3A3]/75 focus:outline-none"
          />
        </label>

        <span aria-hidden="true" className="hidden h-7 w-px bg-[#303030] md:block" />

        {/* Location input */}
        <label className="flex items-center gap-2.5 rounded-xl border-t border-[#303030] px-3 py-2.5 md:w-48 md:border-t-0 md:px-4">
          <MapPin className="h-4 w-4 shrink-0 text-[#00E5FF]" aria-hidden="true" />
          <span className="sr-only">Location</span>
          <input
            type="text"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="Any city"
            className="w-full bg-transparent text-sm font-medium text-white placeholder:font-normal placeholder:text-[#A3A3A3]/75 focus:outline-none"
          />
        </label>

        <span aria-hidden="true" className="hidden h-7 w-px bg-[#303030] md:block" />

        {/* Date dropdown */}
        <label className="flex items-center gap-2.5 rounded-xl border-t border-[#303030] px-3 py-2.5 md:w-44 md:border-t-0 md:px-4">
          <Calendar className="h-4 w-4 shrink-0 text-[#A3A3A3]" aria-hidden="true" />
          <span className="sr-only">Date range</span>
          <select
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="w-full cursor-pointer bg-transparent text-sm font-medium text-white focus:outline-none"
          >
            <option value="any">Any date</option>
            <option value="today">Today</option>
            <option value="week">Next 7 days</option>
            <option value="month">This month</option>
          </select>
        </label>

        {/* Action */}
        <div className="pt-1 md:pt-0 md:pl-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={isDisabled}
            title={
              isDisabled ? 'Event search API will be connected in the next phase' : undefined
            }
            className="md:w-auto md:px-6"
          >
            Explore
          </Button>
        </div>
      </div>
    </form>
  );
}
