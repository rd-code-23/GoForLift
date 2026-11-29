/** Shows the workout's exercise order and highlights the first exercise. */
import { WorkoutTimeline } from '../workout-timeline';

export function WorkoutExerciseOverview({
  exercises,
  currentExerciseIndex,
}: {
  exercises: ReadonlyArray<{ name: string; position: number }>;
  currentExerciseIndex: number;
}) {
  const items = exercises.map((exercise, index) => ({
    id: exercise.position,
    label: exercise.name,
    isCurrent: index === currentExerciseIndex,
  }));

  return (
    <section aria-label="Workout exercises">
      <h2 className="mb-3 text-sm font-semibold lg:sr-only">
        Workout Exercises
      </h2>
      <WorkoutTimeline items={items} />
    </section>
  );
}
