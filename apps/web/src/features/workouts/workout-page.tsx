/** Renders the selected routine's workout start preview. */
import { useState } from 'react';

import { LoadingState } from '@/components/ui/loading-state';
import { PageTitle } from '@/components/ui/page-title';
import { useWorkoutRoutine } from './use-workout-routine';
import { WorkoutExerciseOverview } from './workout-exercise-overview';
import { WorkoutStartCard } from './workout-start-card';
import { WorkoutStats } from './workout-stats';

export function WorkoutPage({ routineId }: { routineId: string }) {
  const { routine, isPending } = useWorkoutRoutine(routineId);
  const [start, setStart] = useState<{
    routineId: string;
    timestamp: number;
  }>();
  const startedAt = start?.routineId === routineId ? start.timestamp : null;

  if (isPending) {
    return <LoadingState label="Loading routine…" />;
  }

  if (!routine) {
    return <p role="alert">We couldn't load this routine.</p>;
  }

  const orderedExercises = [...routine.exercises].sort(
    (first, second) => first.position - second.position,
  );
  const [firstExercise, nextExercise] = orderedExercises;
  const totalSets = orderedExercises.reduce(
    (total, exercise) => total + exercise.sets,
    0,
  );

  return (
    <section className="space-y-5">
      <PageTitle>{routine.name}</PageTitle>
      {firstExercise ? (
        <div className="mx-auto grid w-full max-w-xl items-start gap-5 lg:max-w-6xl lg:grid-cols-[minmax(9rem,13rem)_minmax(0,1fr)_minmax(9rem,13rem)]">
          <div className="lg:col-start-2 lg:row-start-1">
            <WorkoutStartCard
              exercise={firstExercise}
              exerciseName={firstExercise.name}
              hasStarted={startedAt !== null}
              onStart={() => setStart({ routineId, timestamp: Date.now() })}
              nextExerciseName={nextExercise?.name}
            />
          </div>
          <div className="lg:col-start-3 lg:row-start-1">
            <WorkoutStats
              key={routineId}
              startedAt={startedAt}
              totalExercises={orderedExercises.length}
              totalSets={totalSets}
            />
          </div>
          <div className="lg:col-start-1 lg:row-start-1">
            <WorkoutExerciseOverview exercises={orderedExercises} />
          </div>
        </div>
      ) : (
        <p role="alert">This routine has no exercises.</p>
      )}
    </section>
  );
}
