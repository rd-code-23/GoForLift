/** Renders workout timeline rows with optional details and current-step styling. */
import { cn } from '@/lib/utils';

export type WorkoutTimelineItem = {
  id: string | number;
  label: string;
  detail?: string;
  isCurrent?: boolean;
  desktopOnly?: boolean;
};

export function WorkoutTimeline({
  items,
}: {
  items: readonly WorkoutTimelineItem[];
}) {
  const rows = items.map((item) => (
    <li
      aria-current={item.isCurrent ? 'step' : undefined}
      className={cn(
        'relative rounded-lg py-3 pr-3 pl-9',
        item.isCurrent && 'bg-primary/10',
        item.desktopOnly && 'hidden lg:block',
      )}
      key={item.id}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-1/2 left-4 size-2 -translate-y-1/2 rounded-full',
          item.isCurrent ? 'bg-primary' : 'bg-muted-foreground',
        )}
      />
      <p className="text-sm font-semibold [overflow-wrap:anywhere]">
        {item.label}
      </p>
      {item.detail && (
        <p className="text-sm text-muted-foreground">{item.detail}</p>
      )}
    </li>
  ));

  return (
    <ol className="relative isolate space-y-2 before:absolute before:inset-y-5 before:left-[1.1875rem] before:-z-10 before:w-px before:bg-border">
      {rows}
    </ol>
  );
}
