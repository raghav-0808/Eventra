import { Calendar, MapPin, Zap } from 'lucide-react';

const QR_PATTERN = [
  1, 1, 1, 0, 1, 0, 1, 1,
  1, 0, 1, 1, 0, 1, 0, 1,
  1, 1, 1, 0, 1, 1, 1, 0,
  0, 1, 0, 1, 0, 1, 0, 1,
  1, 0, 1, 1, 1, 0, 1, 1,
  1, 1, 0, 0, 1, 1, 0, 1,
  0, 1, 1, 1, 0, 0, 1, 0,
  1, 0, 1, 0, 1, 1, 1, 1,
];

export default function HeroPassStack() {
  return (
    <div className="relative mx-auto w-full max-w-md py-6" aria-hidden="true">
      {/* Subtle lime glow halo behind passes */}
      <div className="absolute -inset-6 rounded-[2rem] bg-[#B6FF00]/[0.06] blur-3xl" />

      {/* Back tilted pass card */}
      <div className="absolute top-2 right-0 left-8 h-[340px] rotate-6 rounded-3xl border border-[#303030] bg-[#101010] p-6 text-white shadow-[var(--shadow-pass)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#00E5FF] uppercase">
            HACKATHON · 36H PASS
          </span>
          <span className="rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#00E5FF]">
            VIP
          </span>
        </div>
        <div className="mt-8">
          <p className="font-display text-2xl font-bold tracking-[-0.03em] text-white">
            BuildSprint ’26
          </p>
          <p className="mt-1 text-xs text-[#A3A3A3]">Turing Innovation Hall · Hyderabad</p>
        </div>
        <div className="ticket-perforation-dark mt-24 w-full" />
        <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-[#A3A3A3]">
          <span>ROW A · LAB 04</span>
          <span className="text-[#00E5FF]">#EV-119</span>
        </div>
      </div>

      {/* Foreground hero pass */}
      <div className="relative z-10 mt-10 mr-4 overflow-hidden rounded-3xl border border-[#303030] bg-[#171717] shadow-[var(--shadow-pass)] transition-all duration-300 hover:border-[#B6FF00]/50">
        {/* Top festival banner */}
        <div className="relative border-b border-[#303030] bg-[#101010] px-6 pt-6 pb-7 text-white">
          <div className="absolute -top-12 -right-8 h-36 w-36 rounded-full bg-[#B6FF00]/14 blur-3xl" />
          <svg
            viewBox="0 0 360 120"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle cx="310" cy="10" r="46" fill="none" stroke="#B6FF00" strokeOpacity="0.45" strokeWidth="1" />
            <circle cx="310" cy="10" r="78" fill="none" stroke="#303030" strokeWidth="1" />
            <path d="M0 95 Q60 55 120 95 T240 95 T360 95" fill="none" stroke="#B6FF00" strokeOpacity="0.55" strokeWidth="1.2" />
          </svg>

          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B6FF00]/35 bg-[#B6FF00]/10 px-3 py-1 text-[11px] font-medium text-[#B6FF00]">
              <Zap className="h-3 w-3" />
              Live Stage Pass
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#A3A3A3]">
              ADMIT 01
            </span>
          </div>

          <h3 className="font-display relative mt-5 text-2xl leading-tight font-bold tracking-[-0.03em] text-white">
            Nightline Indie &amp; Synth Fest
          </h3>
          <p className="relative mt-1.5 text-xs text-[#A3A3A3]">
            Presented by Soundwave Collective
          </p>
        </div>

        {/* Details row */}
        <div className="grid grid-cols-2 gap-4 px-6 py-5 text-left">
          <div>
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.1em] text-[#A3A3A3] uppercase">
              <Calendar className="h-3 w-3 text-[#B6FF00]" />
              Date &amp; Time
            </span>
            <p className="font-display mt-1 text-sm font-semibold text-white tabular-nums">
              Jan 18 · 7:00 PM
            </p>
          </div>
          <div>
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.1em] text-[#A3A3A3] uppercase">
              <MapPin className="h-3 w-3 text-[#00E5FF]" />
              Venue
            </span>
            <p className="font-display mt-1 text-sm font-semibold text-white">
              Horizon Arena
            </p>
          </div>
        </div>

        {/* Ticket tear perforation with notches */}
        <div className="relative flex items-center px-6">
          <span className="absolute -left-3 h-6 w-6 rounded-full border border-[#303030] bg-[#080808]" />
          <div className="ticket-perforation w-full" />
          <span className="absolute -right-3 h-6 w-6 rounded-full border border-[#303030] bg-[#080808]" />
        </div>

        {/* Stub bottom with geometric pass matrix */}
        <div className="flex items-center justify-between gap-4 px-6 py-5">
          <div>
            <p className="font-mono text-[10px] tracking-[0.12em] text-[#A3A3A3] uppercase">
              Zone / Entry
            </p>
            <p className="font-display mt-0.5 text-base font-semibold text-white">
              Front Floor · Gate B
            </p>
            <p className="mt-1 font-mono text-[11px] font-medium text-[#B6FF00]">
              SERIAL EV-2026-084
            </p>
          </div>

          <div className="grid grid-cols-8 gap-[2px] rounded-xl border border-[#303030] bg-[#202020] p-2">
            {QR_PATTERN.map((cell, index) => (
              <span
                key={index}
                className={`h-1.5 w-1.5 rounded-[1px] ${
                  cell ? 'bg-[#B6FF00]' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
