import { cn } from '@/lib/utils';

const GRADIENTS = [
  'from-[#0F5132] to-[#047857]',
  'from-[#047857] to-[#0D9488]',
  'from-[#15803D] to-[#059669]',
  'from-[#0D9488] to-[#0F766E]',
  'from-[#065F46] to-[#10B981]',
];

const STATUS_STYLES: Record<string, string> = {
  scheduled:  'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  confirmed:  'bg-teal-500/15 text-teal-700 dark:text-teal-300',
  inProgress: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
  completed:  'bg-muted text-muted-foreground',
  cancelled:  'bg-destructive/15 text-destructive',
  pending:    'bg-amber-500/15 text-amber-700 dark:text-amber-300',
  noShow:     'bg-muted text-muted-foreground',
};

const STATUS_LABELS: Record<string, string> = {
  inProgress: 'In Progress',
  noShow: 'No Show',
};

interface AppointmentRowProps {
  initials: string;
  name: string;
  meta: string;
  time: string;
  status: string;
}

export function AppointmentRow({ initials, name, meta, time, status }: AppointmentRowProps) {
  const gradient = GRADIENTS[(initials.charCodeAt(0) || 0) % GRADIENTS.length];
  const statusStyle = STATUS_STYLES[status] ?? 'bg-muted text-muted-foreground';
  const statusLabel = STATUS_LABELS[status] ?? (status.charAt(0).toUpperCase() + status.slice(1));

  return (
    <div className="flex items-center gap-3 py-3 border-b border-border/60 last:border-0 transition-colors hover:bg-surface-container/30 px-1 rounded-md">
      <div className={cn(
        'w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center',
        'text-[11px] font-bold text-white flex-shrink-0 shadow-sm',
        gradient,
      )}>
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold text-foreground truncate">{name}</p>
        <p className="text-[11px] text-muted-foreground truncate">{meta}</p>
      </div>
      <span className="text-[11px] font-mono font-medium text-muted-foreground whitespace-nowrap tabular-nums">{time}</span>
      <span className={cn('text-[10px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap', statusStyle)}>
        {statusLabel}
      </span>
    </div>
  );
}
