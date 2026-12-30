export default function EventPoster({ theme = 'concert', className = '' }) {
  if (theme === 'concert') {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#0E0E0E] ${className}`} aria-hidden="true">
        <div className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-[#B6FF00]/14 blur-3xl" />
        <svg viewBox="0 0 360 190" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="#B6FF00" strokeOpacity="0.28" strokeWidth="1.1">
            <circle cx="290" cy="40" r="36" />
            <circle cx="290" cy="40" r="64" strokeOpacity="0.2" />
            <circle cx="290" cy="40" r="96" strokeOpacity="0.12" />
          </g>
          <path
            d="M0 132 Q45 92 90 132 T180 132 T270 132 T360 132"
            fill="none"
            stroke="#B6FF00"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <path
            d="M0 146 Q45 112 90 146 T180 146 T270 146 T360 146"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#171717] to-transparent" />
      </div>
    );
  }

  if (theme === 'hackathon') {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#0C0C0C] ${className}`} aria-hidden="true">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, #262626 1px, transparent 1px), linear-gradient(to bottom, #262626 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute top-4 right-6 h-28 w-28 rounded-full bg-[#00E5FF]/14 blur-3xl" />
        <div className="absolute bottom-9 left-5 flex items-end gap-1.5">
          <span className="h-5 w-1.5 rounded-sm bg-[#303030]" />
          <span className="h-9 w-1.5 rounded-sm bg-[#00E5FF]/65" />
          <span className="h-14 w-1.5 rounded-sm bg-[#00E5FF]/90" />
          <span className="h-8 w-1.5 rounded-sm bg-[#404040]" />
          <span className="h-11 w-1.5 rounded-sm bg-[#B6FF00]/80" />
        </div>
        <div className="absolute top-12 left-5 font-mono text-[10px] tracking-[0.2em] text-[#00E5FF]/70 uppercase">
          {'// build_36h.ship'}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#171717] to-transparent" />
      </div>
    );
  }

  if (theme === 'college') {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#0F0F0F] ${className}`} aria-hidden="true">
        <div className="absolute -bottom-8 -right-6 h-32 w-32 rounded-full bg-[#B6FF00]/12 blur-3xl" />
        <svg viewBox="0 0 360 190" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          <polygon points="36,190 120,34 204,190" fill="none" stroke="#B6FF00" strokeOpacity="0.4" strokeWidth="1.2" />
          <polygon points="150,190 236,56 322,190" fill="none" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.2" />
          <line x1="0" y1="74" x2="360" y2="74" stroke="#303030" strokeDasharray="4 6" strokeWidth="1" />
          <circle cx="96" cy="52" r="5" fill="#B6FF00" opacity="0.85" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#171717] to-transparent" />
      </div>
    );
  }

  if (theme === 'workshop') {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#0C0C0C] ${className}`} aria-hidden="true">
        <div className="absolute top-0 right-4 h-36 w-36 rounded-full bg-[#00E5FF]/12 blur-3xl" />
        <svg viewBox="0 0 360 190" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect x="28" y="34" width="106" height="68" rx="10" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.1" />
          <rect x="64" y="60" width="128" height="78" rx="10" fill="none" stroke="#00E5FF" strokeOpacity="0.42" strokeWidth="1.2" strokeDasharray="5 4" />
          <circle cx="272" cy="116" r="38" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.1" />
          <line x1="234" y1="116" x2="310" y2="116" stroke="#00E5FF" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="272" y1="78" x2="272" y2="154" stroke="#00E5FF" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#171717] to-transparent" />
      </div>
    );
  }

  if (theme === 'sports') {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#0D0D0D] ${className}`} aria-hidden="true">
        <div className="absolute -left-6 top-2 h-32 w-32 rounded-full bg-[#FF3864]/12 blur-3xl" />
        <svg viewBox="0 0 360 190" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          <path d="M-20 175 C90 25, 250 25, 380 175" fill="none" stroke="#FF3864" strokeOpacity="0.45" strokeWidth="1.4" />
          <path d="M-20 195 C95 55, 245 55, 380 195" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.2" />
          <path d="M-20 215 C100 85, 240 85, 380 215" fill="none" stroke="#B6FF00" strokeOpacity="0.32" strokeWidth="1.1" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#171717] to-transparent" />
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#0E0E0E] ${className}`} aria-hidden="true">
      <div className="absolute top-6 right-12 h-32 w-32 rounded-full bg-white/[0.06] blur-3xl" />
      <svg viewBox="0 0 360 190" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <circle cx="96" cy="96" r="52" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.1" />
        <circle cx="156" cy="96" r="52" fill="none" stroke="#B6FF00" strokeOpacity="0.3" strokeWidth="1.1" />
        <circle cx="216" cy="96" r="52" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1.1" />
        <circle cx="276" cy="96" r="52" fill="none" stroke="#00E5FF" strokeOpacity="0.28" strokeWidth="1.1" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#171717] to-transparent" />
    </div>
  );
}
