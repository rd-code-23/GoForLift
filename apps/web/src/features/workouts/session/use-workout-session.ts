/** Tracks a workout's phase and transitions between sets and rest. */
import { useCallback, useState } from 'react';

type SetPosition = { exerciseIndex: number; setNumber: number };
type SessionProgress = {
  startedAt: number;
  completedSets: number;
  lastCompletedPosition: SetPosition | null;
};
type RunningProgress = SessionProgress & { pausedAt: number | null };

type WorkoutState =
  | { phase: 'ready' }
  | ({ phase: 'active'; position: SetPosition } & RunningProgress)
  | ({ phase: 'finished'; finishedAt: number } & SessionProgress)
  | ({
      phase: 'resting';
      position: SetPosition;
      endsAt: number;
      durationSeconds: number;
    } & RunningProgress);

export function useWorkoutSession() {
  const [workout, setWorkout] = useState<WorkoutState>({ phase: 'ready' });

  function startWorkout() {
    if (workout.phase !== 'ready') return;
    setWorkout({
      phase: 'active',
      startedAt: Date.now(),
      completedSets: 0,
      lastCompletedPosition: null,
      pausedAt: null,
      position: { exerciseIndex: 0, setNumber: 1 },
    });
  }

  function completeSet(
    durationSeconds: number,
    nextPosition: SetPosition | undefined,
  ) {
    const now = Date.now();

    setWorkout((current) => {
      if (
        current !== workout ||
        current.phase !== 'active' ||
        current.pausedAt !== null
      )
        return current;
      const progress = {
        startedAt: current.startedAt,
        completedSets: current.completedSets + 1,
        lastCompletedPosition: current.position,
        pausedAt: null,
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
      if (current.phase !== 'resting' || current.pausedAt !== null)
        return current;
      return {
        phase: 'active',
        startedAt: current.startedAt,
        completedSets: current.completedSets,
        lastCompletedPosition: current.lastCompletedPosition,
        pausedAt: null,
        position: current.position,
      };
    });
  }, []);

  function togglePause() {
    const now = Date.now();
    setWorkout((current) => {
      if (current.phase !== 'active' && current.phase !== 'resting')
        return current;
      if (current.pausedAt === null) return { ...current, pausedAt: now };

      const pausedDuration = now - current.pausedAt;
      const resumed = {
        pausedAt: null,
        startedAt: current.startedAt + pausedDuration,
      };
      if (current.phase === 'resting') {
        return {
          ...current,
          ...resumed,
          endsAt: current.endsAt + pausedDuration,
        };
      }
      return { ...current, ...resumed };
    });
  }

  function undoLastSet() {
    const now = Date.now();
    setWorkout((current) => {
      if (current.phase === 'ready' || !current.lastCompletedPosition)
        return current;

      const timeOnCompletionScreen =
        current.phase === 'finished' ? now - current.finishedAt : 0;
      return {
        phase: 'active',
        position: current.lastCompletedPosition,
        startedAt: current.startedAt + timeOnCompletionScreen,
        completedSets: current.completedSets - 1,
        lastCompletedPosition: null,
        pausedAt: current.phase === 'finished' ? null : current.pausedAt,
      };
    });
  }

  const canPause = workout.phase === 'active' || workout.phase === 'resting';
  const pausedAt = canPause ? workout.pausedAt : null;
  const canUndo =
    workout.phase !== 'ready' && workout.lastCompletedPosition !== null;

  return {
    workout,
    canPause,
    canUndo,
    isPaused: pausedAt !== null,
    pausedAt,
    startWorkout,
    completeSet,
    finishRest,
    togglePause,
    undoLastSet,
  };
}
