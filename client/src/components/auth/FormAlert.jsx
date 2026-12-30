import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

const STYLES = {
  error: {
    wrap: 'border-[#FF3864]/40 bg-[#FF3864]/10 text-[#FF3864]',
    icon: AlertCircle,
  },
  success: {
    wrap: 'border-[#B6FF00]/35 bg-[#B6FF00]/10 text-[#B6FF00]',
    icon: CheckCircle2,
  },
  info: {
    wrap: 'border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF]',
    icon: Info,
  },
};

export default function FormAlert({ tone = 'error', message, className = '' }) {
  if (!message) {
    return null;
  }

  const config = STYLES[tone] ?? STYLES.error;
  const Icon = config.icon;

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed ${config.wrap} ${className}`}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
