import { useId } from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';
import { MotionCard } from '@/components/ui/motion';

const COLOR_CONFIG = {
  blue:   { bar: 'from-emerald-600 to-teal-700',  iconBg: 'bg-emerald-50 dark:bg-emerald-950/60', spark: '#047857' },
  green:  { bar: 'from-emerald-500 to-green-700', iconBg: 'bg-emerald-50 dark:bg-emerald-950/60', spark: '#0F5132' },
  amber:  { bar: 'from-amber-500 to-orange-600',  iconBg: 'bg-amber-50 dark:bg-amber-950/50',     spark: '#d97706' },
  purple: { bar: 'from-teal-500 to-emerald-700',  iconBg: 'bg-teal-50 dark:bg-teal-950/60',       spark: '#0d9488' },
  pink:   { bar: 'from-rose-500 to-red-600',      iconBg: 'bg-rose-50 dark:bg-rose-950/50',       spark: '#e11d48' },
} as const;

interface KpiCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: string;
  trendDir?: 'up' | 'down' | 'neutral';
  color: keyof typeof COLOR_CONFIG;
  icon: string;
  sparklineData?: number[];
  isLoading?: boolean;
}

export function KpiCard({
  title, value, subtitle, trend, trendDir = 'neutral',
  color, icon, sparklineData, isLoading,
}: KpiCardProps) {
  const uid = useId();
  const cfg = COLOR_CONFIG[color];
  const sparkData = (sparklineData ?? []).map((v, i) => ({ i, v }));

  return (
    <MotionCard className="h-full">
      <div className="relative h-full bg-card rounded-xl border border-border shadow-sm overflow-hidden transition-colors hover:border-secondary/50">
        <div className={cn('absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r', cfg.bar)} />
        <div className="p-5 pt-5">
          <div className="flex items-start justify-between mb-3">
            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-lg', cfg.iconBg)}>
              {icon}
            </div>
            {trend && (
              <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full tabular-nums', {
                'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300': trendDir === 'up',
                'bg-destructive/15 text-destructive': trendDir === 'down',
                'bg-muted text-muted-foreground': trendDir === 'neutral',
              })}>
                {trendDir === 'up' ? '↑ ' : trendDir === 'down' ? '↓ ' : ''}{trend}
              </span>
            )}
          </div>
          {isLoading ? (
            <div className="h-8 bg-muted rounded animate-pulse my-1" />
          ) : (
            <p className="font-display text-3xl font-semibold text-foreground tracking-tight tabular-nums">{value}</p>
          )}
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mt-1">{title}</p>
          {subtitle && <p className="text-xs text-muted-foreground/80 mt-0.5">{subtitle}</p>}
        </div>
        {sparklineData && sparklineData.length > 0 && (
          <div className="h-10 px-1 pb-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparkData} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id={`kpi-spark-${uid}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={cfg.spark} stopOpacity={0.22} />
                    <stop offset="95%" stopColor={cfg.spark} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone" dataKey="v"
                  stroke={cfg.spark} strokeWidth={1.75}
                  fill={`url(#kpi-spark-${uid})`}
                  dot={false} isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </MotionCard>
  );
}
