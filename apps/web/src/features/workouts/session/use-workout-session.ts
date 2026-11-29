/** Tracks a workout's phase and transitions between sets and rest. */
import { useCallback, useState } from 'react';

type SetPosition = { exerciseIndex: number; setNumber: number };
type SessionProgress = { startedAt: number; completedSets: number };

type WorkoutState =
  | { phase: 'ready' }
  | ({ phase: 'active'; position: SetPosition } & SessionProgress)
  | ({ phase: 'finished'; finishedAt: number } & SessionProgress)
  | ({
      phase: 'resting';
      position: SetPosition;
      endsAt: number;
      durationSeconds: number;
    } & SessionProgress);

export function useWorkoutSession() {
  const [workout, setWorkout] = useState<WorkoutState>({ phase: 'ready' });

  function startWorkout() {
    if (workout.phase !== 'ready') return;
    setWorkout({
      phase: 'active',
      startedAt: Date.now(),
      completedSets: 0,
      position: { exerciseIndex: 0, setNumber: 1 },
    });
  }

  function completeSet(
    durationSeconds: number,
    nextPosition: SetPosition | undefined,
  ) {
    const now = Date.now();

    setWorkout((current) => {
      if (current !== workout || current.phase !== 'active') return current;
      const progress = {
        startedAt: current.startedAt,
        completedSets: current.completedSets + 1,
      };
      if (!nextPosition)
        return { ...progress, phase: 'finished', finishedAt: now };
      if (durationSeconds === 0)
        return { ...progress, phase: 'active', position: nextPosition };

      return {
        ...progress,
        phase: 'resting',
        position: nextPosition,
        durationSeconds,
        endsAt: now + durationSeconds * 1000,
      };
    });
  }

  const finishRest = useCallback(() => {
    setWorkout((current) => {
      if (current.phase !== 'resting') return current;
      return {
        phase: 'active',
        startedAt: current.startedAt,
        completedSets: current.completedSets,
        position: current.position,
      };
    });
  }, []);

  return { workout, startWorkout, completeSet, finishRest };
}
