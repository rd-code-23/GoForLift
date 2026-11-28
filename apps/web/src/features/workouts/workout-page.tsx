/** Renders the selected routine's workout start preview. */
import { LoadingState } from '@/components/ui/loading-state';
import { PageTitle } from '@/components/ui/page-title';
import { useWorkoutRoutine } from './use-workout-routine';
import { WorkoutStartCard } from './workout-start-card';

export function WorkoutPage({ routineId }: { routineId: string }) {
  const { routine, isPending } = useWorkoutRoutine(routineId);

  if (isPending) {
    return <LoadingState label="Loading routine…" />;
  }

  if (!routine) {
    return <p role="alert">We couldn't load this routine.</p>;
  }

  const [firstExercise, nextExercise] = [...routine.exercises].sort(
    (first, second) => first.position - second.position,
  );

  return (
    <section className="space-y-5">
      <PageTitle>{routine.name}</PageTitle>
      {firstExercise ? (
        <WorkoutStartCard
          exercise={firstExercise}
          exerciseName={firstExercise.name}
          nextExerciseName={nextExercise?.name}
        />
      ) : (
        <p role="alert">This routine has no exercises.</p>
      )}
    </section>
  );
}
