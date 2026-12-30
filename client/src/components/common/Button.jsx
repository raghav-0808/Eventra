import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-[#B6FF00] text-[#080808] font-semibold border border-[#B6FF00] hover:bg-[#C6FF33] hover:shadow-[var(--shadow-glow-lime)] active:bg-[#A6EB00] focus-visible:ring-[#B6FF00]/35',
  secondary:
    'bg-[#202020] text-white border border-[#303030] hover:border-[#B6FF00]/55 hover:bg-[#262626] hover:shadow-[0_0_20px_-8px_rgba(182,255,0,0.45)] focus-visible:ring-[#B6FF00]/25',
  outline:
    'bg-[#171717] text-white border border-[#303030] hover:border-[#00E5FF]/60 hover:text-[#00E5FF] hover:shadow-[var(--shadow-glow-cyan)] focus-visible:ring-[#00E5FF]/25',
  limeSoft:
    'bg-[#B6FF00]/10 text-[#B6FF00] border border-[#B6FF00]/30 hover:bg-[#B6FF00] hover:text-[#080808] hover:border-[#B6FF00] hover:shadow-[var(--shadow-glow-lime)] focus-visible:ring-[#B6FF00]/30',
  cyanSoft:
    'bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 hover:bg-[#00E5FF]/20 hover:border-[#00E5FF]/60 hover:shadow-[var(--shadow-glow-cyan)] focus-visible:ring-[#00E5FF]/30',
  ghost:
    'bg-transparent text-[#A3A3A3] border border-transparent hover:bg-[#202020] hover:text-white focus-visible:ring-[#303030]',
  danger:
    'bg-[#FF3864]/15 text-[#FF3864] border border-[#FF3864]/40 hover:bg-[#FF3864] hover:text-white hover:shadow-[0_0_22px_-6px_rgba(255,56,100,0.55)] focus-visible:ring-[#FF3864]/35',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-xs gap-1.5 rounded-lg',
  md: 'h-10.5 px-4.5 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-sm gap-2.5 rounded-xl',
  icon: 'h-10 w-10 rounded-xl justify-center',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  fullWidth = false,
  disabled = false,
  loading = false,
  className = '',
  ...props
}) {
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        'inline-flex shrink-0 items-center justify-center font-medium tracking-[-0.01em] transition-all duration-200',
        'focus:outline-none focus-visible:ring-4',
        'cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none disabled:hover:shadow-none',
        VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] ?? SIZE_CLASSES.md,
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {loading ? (
        <Loader2 className={`${iconClass} animate-spin`} aria-hidden="true" />
      ) : (
        LeftIcon && <LeftIcon className={iconClass} aria-hidden="true" />
      )}
      {children}
      {!loading && RightIcon && <RightIcon className={iconClass} aria-hidden="true" />}
    </button>
  );
}
