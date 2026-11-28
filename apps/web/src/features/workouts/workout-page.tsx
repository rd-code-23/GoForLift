/** Renders the selected routine's workout start preview. */
import { LoadingState } from '@/components/ui/loading-state';
import { PageTitle } from '@/components/ui/page-title';
import { useWorkoutRoutine } from './use-workout-routine';
import { WorkoutExerciseOverview } from './workout-exercise-overview';
import { WorkoutStartCard } from './workout-start-card';

export function WorkoutPage({ routineId }: { routineId: string }) {
  const { routine, isPending } = useWorkoutRoutine(routineId);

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

  return (
    <section className="space-y-5">
      <PageTitle>{routine.name}</PageTitle>
      {firstExercise ? (
        <div className="mx-auto grid w-full max-w-xl items-start gap-5 lg:max-w-4xl lg:grid-cols-[minmax(10rem,14rem)_minmax(0,1fr)]">
          <div className="lg:col-start-2 lg:row-start-1">
            <WorkoutStartCard
              exercise={firstExercise}
              exerciseName={firstExercise.name}
              nextExerciseName={nextExercise?.name}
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
