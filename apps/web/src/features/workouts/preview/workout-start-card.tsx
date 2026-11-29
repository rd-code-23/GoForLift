/** Displays the first set and its targets before a workout starts. */
import type { CreateRoutineInput } from '@goforlift/contracts';

import { Button } from '@/components/ui/button';

type WorkoutStartCardProps = {
  exercise: CreateRoutineInput['exercises'][number];
  exerciseName: string;
  setNumber: number;
  hasStarted: boolean;
  isPaused: boolean;
  onCompleteSet: () => void;
  onStart: () => void;
  nextExerciseName?: string;
};

export function WorkoutStartCard({
  exercise,
  exerciseName,
  setNumber,
  hasStarted,
  isPaused,
  onCompleteSet,
  onStart,
  nextExerciseName,
}: WorkoutStartCardProps) {
  return (
    <section className="mx-auto w-full max-w-xl space-y-5 rounded-xl border bg-surface p-4 text-center sm:p-6">
      <div>
        <h2 className="text-2xl font-semibold sm:text-3xl">{exerciseName}</h2>
        <p className="mt-1 text-muted-foreground">
          Set {setNumber} of {exercise.sets}
        </p>
      </div>
      <dl className="grid grid-cols-3 gap-2 sm:gap-3">
        <Target label="Target reps" value={exercise.targetReps} unit="reps" />
        <Target
          label="Target weight"
          value={exercise.weight}
          unit={exercise.weightUnit}
        />
        <Target
          label="Rest (set)"
          value={exercise.restBetweenSetsSeconds}
          unit="sec"
        />
      </dl>
      <Button
        className="h-14 w-full text-lg"
        disabled={isPaused}
        onClick={hasStarted ? onCompleteSet : onStart}
        type="button"
      >
        {hasStarted ? 'Complete Set' : 'Start'}
      </Button>
      {(setNumber < exercise.sets || nextExerciseName) && (
        <p className="rounded-lg bg-surface-elevated px-3 py-4 text-sm text-muted-foreground">
          Up Next:{' '}
          {setNumber < exercise.sets
            ? `Set ${setNumber + 1} of ${exercise.sets} · ${exercise.targetReps} reps · ${exercise.weight} ${exercise.weightUnit}`
            : nextExerciseName}
        </p>
      )}
    </section>
  );
}

function Target({
  label,
  value,
  unit,
}: {
  label: string;
  value: number;
  unit: string;
}) {
  return (
    <div className="min-w-0 rounded-lg bg-surface-elevated px-1 py-3">
      <dt className="text-xs text-muted-foreground sm:text-sm">{label}</dt>
      <dd className="mt-1">
        <span className="block [overflow-wrap:anywhere] text-2xl font-semibold tabular-nums sm:text-3xl">
          {value}
        </span>
        <span className="text-sm text-muted-foreground">{unit}</span>
      </dd>
    </div>
  );
}
