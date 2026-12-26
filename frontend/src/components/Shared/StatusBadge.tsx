const STATUS_STYLES: Record<string, { badge: string; dot: string }> = {
  active:      { badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300', dot: 'bg-emerald-500' },
  inactive:    { badge: 'bg-muted text-muted-foreground', dot: 'bg-muted-foreground' },
  pending:     { badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  cancelled:   { badge: 'bg-destructive/15 text-destructive', dot: 'bg-destructive' },
  completed:   { badge: 'bg-teal-500/15 text-teal-700 dark:text-teal-300', dot: 'bg-teal-500' },
  scheduled:   { badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300', dot: 'bg-emerald-500' },
  confirmed:   { badge: 'bg-teal-500/15 text-teal-700 dark:text-teal-300', dot: 'bg-teal-500' },
  // Billing
  draft:       { badge: 'bg-muted text-muted-foreground', dot: 'bg-muted-foreground' },
  issued:      { badge: 'bg-teal-500/15 text-teal-700 dark:text-teal-300', dot: 'bg-teal-500' },
  paid:        { badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300', dot: 'bg-emerald-500' },
  partial:     { badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  overdue:     { badge: 'bg-destructive/15 text-destructive', dot: 'bg-destructive' },
  unpaid:      { badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  void:        { badge: 'bg-muted text-muted-foreground', dot: 'bg-muted-foreground' },
  // Lab
  in_progress: { badge: 'bg-teal-500/15 text-teal-700 dark:text-teal-300', dot: 'bg-teal-500' },
  processing:  { badge: 'bg-teal-500/15 text-teal-700 dark:text-teal-300', dot: 'bg-teal-500' },
  preliminary: { badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  final:       { badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300', dot: 'bg-emerald-500' },
  resulted:    { badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300', dot: 'bg-emerald-500' },
  amended:     { badge: 'bg-orange-500/15 text-orange-700 dark:text-orange-300', dot: 'bg-orange-500' },
  // Pharmacy & Inventory
  dispensed:   { badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300', dot: 'bg-emerald-500' },
  in:          { badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300', dot: 'bg-emerald-500' },
  out:         { badge: 'bg-destructive/15 text-destructive', dot: 'bg-destructive' },
  adjustment:  { badge: 'bg-teal-500/15 text-teal-700 dark:text-teal-300', dot: 'bg-teal-500' },
  waste:       { badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  // Priority
  routine:     { badge: 'bg-muted text-muted-foreground', dot: 'bg-muted-foreground' },
  urgent:      { badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  stat:        { badge: 'bg-destructive/15 text-destructive', dot: 'bg-destructive' },
};

interface StatusBadgeProps {
  status: string;
  label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const cfg = STATUS_STYLES[status.toLowerCase()] ?? STATUS_STYLES['inactive'];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${cfg.badge}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      {label ?? status.replace(/_/g, ' ')}
    </span>
  );
}
