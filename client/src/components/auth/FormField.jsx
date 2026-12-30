import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export default function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  hint,
  icon: Icon,
  autoComplete,
  required = false,
  disabled = false,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#A3A3A3]"
      >
        <span>
          {label}
          {required && <span className="ml-0.5 text-[#B6FF00]">*</span>}
        </span>
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]"
            aria-hidden="true"
          />
        )}

        <input
          id={id}
          name={id}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={[
            'h-11 w-full rounded-xl border bg-[#202020] text-sm text-white placeholder:text-[#A3A3A3]/55',
            'transition-all duration-150 focus:outline-none focus:ring-4',
            'disabled:cursor-not-allowed disabled:opacity-55',
            Icon ? 'pl-10' : 'pl-3.5',
            isPassword ? 'pr-11' : 'pr-3.5',
            error
              ? 'border-[#FF3864]/70 focus:border-[#FF3864] focus:ring-[#FF3864]/15'
              : 'border-[#303030] focus:border-[#B6FF00]/70 focus:ring-[#B6FF00]/12',
          ].join(' ')}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-md p-1 text-[#A3A3A3] transition hover:text-white"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>

      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-[#FF3864]">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-xs text-[#A3A3A3]/80">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
