/** Tracks a workout's phase and transitions between sets and rest. */
import { useState } from 'react';

type WorkoutState =
  | { phase: 'ready' }
  | { phase: 'active'; startedAt: number }
  | {
      phase: 'resting';
      startedAt: number;
      endsAt: number;
      durationSeconds: number;
    };

export function useWorkoutSession() {
  const [workout, setWorkout] = useState<WorkoutState>({ phase: 'ready' });

  function startWorkout() {
    if (workout.phase !== 'ready') return;
    setWorkout({ phase: 'active', startedAt: Date.now() });
  }

  function completeSet(durationSeconds: number) {
    if (workout.phase !== 'active') return;

    setWorkout({
      phase: 'resting',
      startedAt: workout.startedAt,
      durationSeconds,
      endsAt: Date.now() + durationSeconds * 1000,
    });
  }

  return { workout, startWorkout, completeSet };
}
