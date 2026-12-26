import type { ReactNode } from 'react';

/** dotColor must be a valid CSS color string (e.g. '#ef4444', 'rgb(...)') — not a Tailwind class */
interface AlertItemProps {
  dotColor: string;
  children: ReactNode;
  time?: string;
}

export function AlertItem({ dotColor, children, time }: AlertItemProps) {
  return (
    <div className="flex gap-3 py-2.5 border-b border-border/60 last:border-0">
      <div
        className="w-2 h-2 rounded-full flex-shrink-0 mt-[6px]"
        style={{ backgroundColor: dotColor }}
      />
      <div>
        <p className="text-xs text-foreground/90 leading-relaxed">{children}</p>
        {time && <p className="text-[11px] font-mono text-muted-foreground mt-0.5 tabular-nums">{time}</p>}
      </div>
    </div>
  );
}
