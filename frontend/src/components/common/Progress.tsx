type ProgressProps = {
  value: number;
  className?: string;
  barClassName?: string;
  height?: string;
  animated?: boolean;
};

export function Progress({
  value,
  className = 'bg-base/80',
  barClassName = 'bg-accent',
  height = 'h-2',
  animated = true,
}: ProgressProps) {
  return (
    <div className={`w-full overflow-hidden rounded-full ${height} ${className}`}>
      <div
        className={`h-full rounded-full ${barClassName} transition-[width] duration-700 ease-out`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        data-animated={animated}
      />
    </div>
  );
}

export function ScoreRing({
  value,
  size = 88,
  stroke = 8,
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(126,143,189,0.18)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="url(#ring-grad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 900ms cubic-bezier(0.21,0.6,0.35,1)' }}
        />
        <defs>
          <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#826BFF" />
            <stop offset="1" stopColor="#35C6E8" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-lg font-bold text-ink">{value}%</span>
        {label && <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-faint">{label}</span>}
      </div>
    </div>
  );
}
