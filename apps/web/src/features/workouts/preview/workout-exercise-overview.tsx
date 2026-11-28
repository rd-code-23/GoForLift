/** Shows the workout's exercise order and highlights the first exercise. */
import { cn } from '@/lib/utils';

type WorkoutExerciseOverviewProps = {
  exercises: ReadonlyArray<{ name: string; position: number }>;
};

export function WorkoutExerciseOverview({
  exercises,
}: WorkoutExerciseOverviewProps) {
  const exerciseItems = exercises.map((exercise, index) => {
    const isCurrent = index === 0;

    return (
      <li
        aria-current={isCurrent ? 'step' : undefined}
        className={cn(
          'relative rounded-lg py-3 pr-3 pl-9',
          isCurrent && 'bg-primary/10',
        )}
        key={exercise.position}
      >
        <span
          aria-hidden="true"
          className={cn(
            'absolute top-1/2 left-4 size-2 -translate-y-1/2 rounded-full',
            isCurrent ? 'bg-primary' : 'bg-muted-foreground',
          )}
        />
        <p className="text-sm font-semibold [overflow-wrap:anywhere]">
          {exercise.name}
        </p>
      </li>
    );
  });

  return (
    <section aria-label="Workout exercises">
      <h2 className="mb-3 text-sm font-semibold lg:sr-only">
        Workout Exercises
      </h2>
      <ol className="relative isolate space-y-2 before:absolute before:inset-y-5 before:left-[1.1875rem] before:-z-10 before:w-px before:bg-border">
        {exerciseItems}
      </ol>
    </section>
  );
}
