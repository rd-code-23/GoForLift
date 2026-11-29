/** Centers the rest countdown, next set, and rest controls. */
import type { CreateRoutineInput } from '@goforlift/contracts';
import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { WorkoutPauseButton } from './workout-pause-button';
import { WorkoutRestTimer } from './workout-rest-timer';

export function WorkoutRestScreen({
  cancelButton,
  durationSeconds,
  endsAt,
  nextExercise,
  nextSetNumber,
  onFinishRest,
  onTogglePause,
  pausedAt,
  undoButton,
}: {
  cancelButton: ReactNode;
  durationSeconds: number;
  endsAt: number;
  nextExercise: CreateRoutineInput['exercises'][number];
  nextSetNumber: number;
  onFinishRest: () => void;
  onTogglePause: () => void;
  pausedAt: number | null;
  undoButton: ReactNode;
}) {
  const isPaused = pausedAt !== null;
  return (
    <section className="mx-auto flex min-h-[calc(100dvh-12.75rem)] w-full max-w-sm flex-col justify-center gap-5 px-4 py-8 text-center lg:min-h-[calc(100dvh-4.75rem)] lg:max-w-lg">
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
      <div className="flex flex-wrap justify-center gap-3">
        <WorkoutPauseButton isPaused={isPaused} onTogglePause={onTogglePause} />
        {cancelButton}
        {undoButton}
      </div>
    </section>
  );
}
