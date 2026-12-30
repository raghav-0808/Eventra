const TONE_CLASSES = {
  lime: 'bg-[#B6FF00]/10 text-[#B6FF00] border-[#B6FF00]/30',
  cyan: 'bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30',
  error: 'bg-[#FF3864]/12 text-[#FF3864] border-[#FF3864]/35',
  neutral: 'bg-[#202020] text-[#A3A3A3] border-[#303030]',
  surface: 'bg-[#080808]/85 text-white border-[#303030] backdrop-blur-sm',
};

const DOT_CLASSES = {
  lime: 'bg-[#B6FF00] shadow-[0_0_8px_rgba(182,255,0,0.85)]',
  cyan: 'bg-[#00E5FF] shadow-[0_0_8px_rgba(0,229,255,0.85)]',
  error: 'bg-[#FF3864] shadow-[0_0_8px_rgba(255,56,100,0.75)]',
  neutral: 'bg-[#A3A3A3]',
  surface: 'bg-white',
};

export default function Badge({ children, tone = 'lime', dot = false, className = '' }) {
  const resolvedTone = TONE_CLASSES[tone] ? tone : 'neutral';

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-[0.02em]',
        TONE_CLASSES[resolvedTone],
        className,
      ].join(' ')}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${DOT_CLASSES[resolvedTone]}`} />}
      {children}
    </span>
  );
}
