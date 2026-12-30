import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button } from '../components/common/index.js';

const HOST_PERKS = [
  'Launch concerts, college fests, hackathons, and workshops with pass-ready pages.',
  'Configure multiple ticket tiers with transparent capacity and availability badges.',
  'Designed to plug straight into the Eventra Express + MongoDB organizer API.',
];

export default function OrganizerRegisterPage() {
  return (
    <div className="bg-[#080808] text-white">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#A3A3A3] transition hover:text-[#B6FF00]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>

        <div className="mt-6 overflow-hidden rounded-3xl border border-[#303030] bg-[#171717]">
          <div className="border-b border-[#303030] bg-[#101010] px-6 py-8 sm:px-10">
            <Badge tone="lime" dot>
              Organizer Onboarding Preview
            </Badge>
            <h1 className="font-display mt-4 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Register as an Eventra Organizer
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              Set up your club, college committee, or event brand to publish passes and manage
              attendees. Form submission will activate once authentication APIs are wired.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 md:grid-cols-12">
            {/* Preview form fields */}
            <form className="space-y-4 md:col-span-7" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                  Organization / Club Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Soundwave Collective"
                  className="h-11 w-full rounded-xl border border-[#303030] bg-[#202020] px-4 text-sm text-white placeholder:text-[#A3A3A3]/60 focus:border-[#B6FF00]/65 focus:outline-none focus:ring-4 focus:ring-[#B6FF00]/10"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                  Work or Campus Email
                </label>
                <input
                  type="email"
                  placeholder="team@organization.org"
                  className="h-11 w-full rounded-xl border border-[#303030] bg-[#202020] px-4 text-sm text-white placeholder:text-[#A3A3A3]/60 focus:border-[#B6FF00]/65 focus:outline-none focus:ring-4 focus:ring-[#B6FF00]/10"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                  Primary Event Type
                </label>
                <select
                  defaultValue="college"
                  className="h-11 w-full cursor-pointer rounded-xl border border-[#303030] bg-[#202020] px-4 text-sm text-white focus:border-[#B6FF00]/65 focus:outline-none focus:ring-4 focus:ring-[#B6FF00]/10"
                >
                  <option value="college">College Festival / Campus Club</option>
                  <option value="hackathon">Hackathon / Tech Community</option>
                  <option value="concert">Concert / Live Music</option>
                  <option value="workshop">Workshop / Training Lab</option>
                  <option value="sports">Sports / Tournament</option>
                  <option value="other">Other Public Events</option>
                </select>
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  to="/register?role=organizer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#B6FF00] bg-[#B6FF00] px-6 text-sm font-semibold text-[#080808] transition-all duration-200 hover:bg-[#C6FF33] hover:shadow-[var(--shadow-glow-lime)]"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Create Organizer Account
                </Link>
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  fullWidth
                  disabled
                  title="Club verification workflow will be connected in the next phase"
                >
                  Request Club Verification (Next Phase)
                </Button>
              </div>
            </form>

            {/* Perks column */}
            <div className="rounded-2xl border border-[#303030] bg-[#202020] p-6 md:col-span-5">
              <h2 className="font-display text-base font-semibold text-white">
                Built for hosts
              </h2>
              <ul className="mt-4 space-y-3.5 text-xs leading-relaxed text-[#A3A3A3]">
                {HOST_PERKS.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B6FF00]"
                      aria-hidden="true"
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
