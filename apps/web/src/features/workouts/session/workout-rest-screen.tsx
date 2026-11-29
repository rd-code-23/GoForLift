/** Centers the rest countdown, next set, and rest controls. */
import type { CreateRoutineInput } from '@goforlift/contracts';

import { Button } from '@/components/ui/button';
import { WorkoutRestTimer } from './workout-rest-timer';

export function WorkoutRestScreen({
  durationSeconds,
  endsAt,
  exercises,
}: {
  durationSeconds: number;
  endsAt: number;
  exercises: readonly CreateRoutineInput['exercises'][number][];
}) {
  const [currentExercise, followingExercise] = exercises;
  const hasMoreSets = currentExercise !== undefined && currentExercise.sets > 1;
  const nextExercise = hasMoreSets ? currentExercise : followingExercise;
  const nextSetNumber = hasMoreSets ? 2 : 1;

  return (
    <section className="mx-auto flex min-h-[calc(100dvh-12.75rem)] w-full max-w-sm flex-col justify-center gap-5 px-4 py-8 text-center lg:min-h-[calc(100dvh-4.75rem)]">
      <h1 className="text-sm font-semibold uppercase">Rest</h1>
      <WorkoutRestTimer durationSeconds={durationSeconds} endsAt={endsAt} />
      {nextExercise && (
        <div className="space-y-1">
          <h2 className="text-sm font-medium">Next</h2>
          <p className="text-xl font-semibold">
            Set {nextSetNumber} of {nextExercise.sets}
          </p>
          <p className="text-muted-foreground">
            {nextExercise.targetReps} reps · {nextExercise.weight}{' '}
            {nextExercise.weightUnit}
          </p>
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
  );
}
