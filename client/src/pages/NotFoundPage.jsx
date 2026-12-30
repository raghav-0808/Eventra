import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <div className="relative overflow-hidden rounded-3xl border border-[#303030] bg-[#171717] px-8 py-12 shadow-[var(--shadow-card)]">
        <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#FF3864] uppercase">
          Pass Not Found · 404
        </span>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-white">
          This event page doesn’t exist
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
          The link may have expired or moved. Head back to Eventra to browse the visual showcase.
        </p>

        <div className="relative my-8 flex items-center">
          <span
            aria-hidden="true"
            className="absolute -left-11 h-6 w-6 rounded-full border border-[#303030] bg-[#080808]"
          />
          <div className="ticket-perforation w-full" />
          <span
            aria-hidden="true"
            className="absolute -right-11 h-6 w-6 rounded-full border border-[#303030] bg-[#080808]"
          />
        </div>

        <Link
          to="/"
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#B6FF00] bg-[#B6FF00] px-5 text-sm font-semibold text-[#080808] transition-all duration-200 hover:bg-[#C6FF33] hover:shadow-[var(--shadow-glow-lime)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Eventra
        </Link>
      </div>
    </section>
  );
}
