interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
  triggerImmediately?: boolean;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: AnimatedCounterProps) {
  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {target.toFixed(decimals)}
      {suffix}
    </span>
  );
}
