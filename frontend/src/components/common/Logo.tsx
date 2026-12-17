type LogoProps = {
  className?: string;
  markOnly?: boolean;
};

export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="orvanta-g" x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A99AFF" />
          <stop offset="1" stopColor="#826BFF" />
        </linearGradient>
        <linearGradient id="orvanta-g2" x1="10" y1="30" x2="30" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#35C6E8" />
          <stop offset="1" stopColor="#826BFF" />
        </linearGradient>
      </defs>
      <path
        d="M20 5.5 32.5 13v14L20 34.5 7.5 27V13L20 5.5Z"
        stroke="url(#orvanta-g)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="4.2" fill="url(#orvanta-g)" />
      <ellipse
        cx="20"
        cy="20"
        rx="12.5"
        ry="5.4"
        stroke="url(#orvanta-g2)"
        strokeWidth="1.8"
        transform="rotate(-24 20 20)"
      />
      <circle cx="31.2" cy="14.1" r="2" fill="#35C6E8" />
    </svg>
  );
}

export default function Logo({ className = '', markOnly = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      {!markOnly && (
        <span className="font-display text-lg font-700 tracking-[0.14em] text-ink">
          ORVANTA
        </span>
      )}
    </span>
  );
}
