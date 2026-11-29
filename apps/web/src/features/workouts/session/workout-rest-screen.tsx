/** Shows the rest countdown and previews the remaining planned sets. */
import type { CreateRoutineInput } from '@goforlift/contracts';

import { Button } from '@/components/ui/button';
import { WorkoutTimeline } from '../workout-timeline';
import { WorkoutRestTimer } from './workout-rest-timer';

const MAX_UPCOMING_SETS = 2;

type PlannedExercise = CreateRoutineInput['exercises'][number] & {
  name: string;
};

export function WorkoutRestScreen({
  durationSeconds,
  endsAt,
  exercises,
}: {
  durationSeconds: number;
  endsAt: number;
  exercises: readonly PlannedExercise[];
}) {
  const upcomingSets = [];

  for (const [index, exercise] of exercises.entries()) {
    const completedSets = index === 0 ? 1 : 0;
    const firstUpcomingSet = completedSets + 1;
    for (
      let set = firstUpcomingSet;
      set <= exercise.sets && upcomingSets.length < MAX_UPCOMING_SETS;
      set++
    ) {
      upcomingSets.push({
        id: `${exercise.position}-${set}`,
        label: exercise.name,
        setLabel: `Set ${set} of ${exercise.sets}`,
        targets: `${exercise.targetReps} reps · ${exercise.weight} ${exercise.weightUnit}`,
      });
    }
    if (upcomingSets.length === MAX_UPCOMING_SETS) break;
  }

  const [nextSet] = upcomingSets;
  const timelineItems = upcomingSets.map(
    ({ id, label, setLabel, targets }) => ({
      id,
      label,
      detail: `${setLabel} · ${targets}`,
    }),
  );

  return (
    <div className="mx-auto grid w-full max-w-xl gap-5 lg:max-w-4xl lg:grid-cols-[minmax(0,1fr)_minmax(13rem,17rem)] lg:items-start">
      <section className="space-y-5 px-4 py-8 text-center">
        <h1 className="text-sm font-semibold uppercase">Rest</h1>
        <WorkoutRestTimer durationSeconds={durationSeconds} endsAt={endsAt} />
        {nextSet && (
          <div className="space-y-1">
            <h2 className="text-sm font-medium">Next</h2>
            <p className="text-xl font-semibold">{nextSet.setLabel}</p>
            <p className="text-muted-foreground">{nextSet.targets}</p>
          </div>
        )}
        <Button
          className="min-h-11 w-full"
          disabled
          type="button"
          variant="outline"
        >
          Skip Rest
        </Button>
      </section>
      {nextSet && (
        <section
          aria-label="Upcoming sets"
          className="hidden rounded-xl border bg-surface p-4 lg:block"
        >
          <h2 className="mb-2 text-sm font-semibold">Upcoming</h2>
          <WorkoutTimeline items={timelineItems} />
        </section>
      )}
    </div>
  );
}
