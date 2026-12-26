interface StatBarProps {
  label: string;
  value: number;
  max?: number;
  color?: string;
  unit?: string;
  valueLabel?: string;
}

export function StatBar({ label, value, max = 100, color = '#047857', unit = '%', valueLabel }: StatBarProps) {
  const pct = max > 0 ? Math.min(Math.max((value / max) * 100, 0), 100) : 0;
  return (
    <div className="flex items-center gap-3 py-2">
      <span className="text-xs text-muted-foreground w-28 flex-shrink-0 truncate">{label}</span>
      <div className="flex-1 h-2 bg-surface-container rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs font-mono font-bold text-foreground w-12 text-right flex-shrink-0 tabular-nums">
        {valueLabel !== undefined ? valueLabel : unit === '%' ? `${Math.round(pct)}%` : `${value} ${unit}`}
      </span>
    </div>
  );
}
