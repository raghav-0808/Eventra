export default function BrandMark({ size = 'md', showWordmark = true, inverted = false }) {
  const dimensions = {
    sm: 'h-7 w-7',
    md: 'h-9 w-9',
    lg: 'h-11 w-11',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
  };

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        fill="none"
        className={`${dimensions[size]} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M11 6h26a5 5 0 0 1 5 5v7a6 6 0 0 0 0 12v7a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5v-7a6 6 0 0 0 0-12v-7a5 5 0 0 1 5-5Z"
          fill={inverted ? '#B6FF00' : '#B6FF00'}
        />
        <path d="M17.5 15.5h13v4h-8.5v2.75h7.25v3.75H22v2.75h8.5v4h-13v-17.25Z" fill="#080808" />
      </svg>

      {showWordmark && (
        <span
          className={`font-display ${textSizes[size]} font-bold tracking-[-0.03em] text-white`}
        >
          Eventra
        </span>
      )}
    </span>
  );
}
