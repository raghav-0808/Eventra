export function Skeleton({ className = '', tinted = false }) {
  return (
    <div
      aria-hidden="true"
      className={`${tinted ? 'eventra-skeleton-tint' : 'eventra-skeleton'} rounded-lg ${className}`}
    />
  );
}

export function EventCardSkeleton() {
  return (
    <div
      aria-label="Loading event card"
      role="status"
      className="relative flex flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#171717] shadow-[var(--shadow-card)]"
    >
      {/* Poster area */}
      <div className="relative h-48 w-full p-4">
        <Skeleton tinted className="h-full w-full rounded-xl" />
        <div className="absolute top-7 right-7 h-12 w-12 rounded-xl border border-[#303030] bg-[#202020]/95 p-2">
          <Skeleton className="mx-auto mb-1.5 h-2.5 w-7" />
          <Skeleton className="mx-auto h-4 w-6" />
        </div>
        <div className="absolute bottom-7 left-7">
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
      </div>

      {/* Body details */}
      <div className="flex flex-1 flex-col gap-3 px-5 pt-1 pb-5">
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-4 w-16 rounded-full" />
        </div>
        <Skeleton className="h-5 w-4/5" />
        <div className="space-y-2 pt-1">
          <Skeleton className="h-3.5 w-3/5" />
          <Skeleton className="h-3.5 w-1/2" />
        </div>
      </div>

      {/* Perforated ticket divider */}
      <div className="relative flex items-center px-5">
        <span
          aria-hidden="true"
          className="absolute -left-2.5 h-5 w-5 rounded-full border border-[#303030] bg-[#080808]"
        />
        <div className="ticket-perforation w-full" />
        <span
          aria-hidden="true"
          className="absolute -right-2.5 h-5 w-5 rounded-full border border-[#303030] bg-[#080808]"
        />
      </div>

      {/* Stub footer */}
      <div className="flex items-center justify-between px-5 py-4">
        <div className="space-y-1.5">
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-5 w-20" />
        </div>
        <Skeleton tinted className="h-9 w-24 rounded-lg" />
      </div>
    </div>
  );
}

export function CategoryCardSkeleton() {
  return (
    <div
      aria-label="Loading category card"
      role="status"
      className="flex flex-col justify-between rounded-2xl border border-[#303030] bg-[#171717] p-5 shadow-[var(--shadow-card)]"
    >
      <div className="flex items-start justify-between">
        <Skeleton tinted className="h-11 w-11 rounded-xl" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <div className="mt-5 space-y-2">
        <Skeleton className="h-4.5 w-2/3" />
        <Skeleton className="h-3.5 w-full" />
      </div>
    </div>
  );
}

export function SearchBarSkeleton() {
  return (
    <div
      aria-label="Loading search bar"
      role="status"
      className="flex flex-col gap-3 rounded-2xl border border-[#303030] bg-[#171717] p-3 shadow-[var(--shadow-search)] md:flex-row md:items-center md:gap-4 md:p-2.5"
    >
      <Skeleton className="h-11 flex-1 rounded-xl" />
      <Skeleton className="hidden h-7 w-px md:block" />
      <Skeleton className="h-11 w-full rounded-xl md:w-44" />
      <Skeleton className="hidden h-7 w-px md:block" />
      <Skeleton className="h-11 w-full rounded-xl md:w-40" />
      <Skeleton tinted className="h-11 w-full rounded-xl md:w-32" />
    </div>
  );
}
