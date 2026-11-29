/** Centers the rest countdown, next set, and rest controls. */
import type { CreateRoutineInput } from '@goforlift/contracts';

import { Button } from '@/components/ui/button';
import { WorkoutRestTimer } from './workout-rest-timer';

export function WorkoutRestScreen({
  durationSeconds,
  endsAt,
  nextExercise,
  nextSetNumber,
  onFinishRest,
  pausedAt,
}: {
  durationSeconds: number;
  endsAt: number;
  nextExercise: CreateRoutineInput['exercises'][number];
  nextSetNumber: number;
  onFinishRest: () => void;
  pausedAt: number | null;
}) {
  const isPaused = pausedAt !== null;
  return (
    <section className="flex flex-col gap-5 text-center">
      <h1 className="text-sm font-semibold uppercase">Rest</h1>
      <WorkoutRestTimer
        durationSeconds={durationSeconds}
        endsAt={endsAt}
        onFinish={onFinishRest}
        pausedAt={pausedAt}
      />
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
      <Button
        className="mx-auto min-h-11 w-full max-w-sm"
        disabled={isPaused}
        onClick={onFinishRest}
        type="button"
        variant="outline"
      >
        Skip Rest
      </Button>
    </section>
  );
}
