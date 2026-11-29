/** Renders the selected routine's workout start preview. */
import { LoadingState } from '@/components/ui/loading-state';
import { PageTitle } from '@/components/ui/page-title';
import { useWorkoutRoutine } from './use-workout-routine';
import { WorkoutExerciseOverview } from './preview/workout-exercise-overview';
import { WorkoutStartCard } from './preview/workout-start-card';
import { useWorkoutSession } from './session/use-workout-session';
import { WorkoutRestTimer } from './session/workout-rest-timer';
import { WorkoutStats } from './session/workout-stats';
import { WorkoutUpcoming } from './session/workout-upcoming';

export function WorkoutPage({ routineId }: { routineId: string }) {
  return <RoutineWorkout key={routineId} routineId={routineId} />;
}

function RoutineWorkout({ routineId }: { routineId: string }) {
  const { routine, isPending } = useWorkoutRoutine(routineId);
  const { workout, startWorkout, completeSet } = useWorkoutSession();

  if (isPending) {
    return <LoadingState label="Loading routine…" />;
  }

  if (!routine) {
    return <p role="alert">We couldn't load this routine.</p>;
  }

  const orderedExercises = [...routine.exercises].sort(
    (first, second) => first.position - second.position,
  );

  if (workout.phase === 'resting') {
    return (
      <div className="mx-auto grid w-full max-w-xl gap-5 lg:max-w-4xl lg:grid-cols-[minmax(0,1fr)_minmax(13rem,17rem)] lg:items-start">
        <WorkoutRestTimer
          durationSeconds={workout.durationSeconds}
          endsAt={workout.endsAt}
        />
        <WorkoutUpcoming exercises={orderedExercises} />
      </div>
    );
  }

  const [firstExercise, nextExercise] = orderedExercises;
  const totalSets = orderedExercises.reduce(
    (total, exercise) => total + exercise.sets,
    0,
  );
  const startedAt = workout.phase === 'active' ? workout.startedAt : null;

  return (
    <section className="space-y-5">
      <PageTitle>{routine.name}</PageTitle>
      {firstExercise ? (
        <div className="mx-auto grid w-full max-w-xl items-start gap-5 lg:max-w-6xl lg:grid-cols-[minmax(9rem,13rem)_minmax(0,1fr)_minmax(9rem,13rem)]">
          <div className="lg:col-start-2 lg:row-start-1">
            <WorkoutStartCard
              exercise={firstExercise}
              exerciseName={firstExercise.name}
              hasStarted={workout.phase === 'active'}
              onCompleteSet={() =>
                completeSet(firstExercise.restBetweenSetsSeconds)
              }
              onStart={startWorkout}
              nextExerciseName={nextExercise?.name}
            />
          </div>
          <div className="lg:col-start-3 lg:row-start-1">
            <WorkoutStats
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
