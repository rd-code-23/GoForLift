/** Previews the next two planned sets following the first completed set. */
import type { CreateRoutineInput } from '@goforlift/contracts';
import { WorkoutTimeline, type WorkoutTimelineItem } from '../workout-timeline';

const MAX_UPCOMING_SETS = 2;

type PlannedExercise = CreateRoutineInput['exercises'][number] & {
  name: string;
};

export function WorkoutUpcoming({
  exercises,
}: {
  exercises: readonly PlannedExercise[];
}) {
  const items: WorkoutTimelineItem[] = [];

  for (const [index, exercise] of exercises.entries()) {
    const completedSets = index === 0 ? 1 : 0;
    const firstUpcomingSet = completedSets + 1;
    for (
      let set = firstUpcomingSet;
      set <= exercise.sets && items.length < MAX_UPCOMING_SETS;
      set++
    ) {
      items.push({
        id: `${exercise.position}-${set}`,
        label: exercise.name,
        detail: `Set ${set} of ${exercise.sets} · ${exercise.targetReps} reps · ${exercise.weight} ${exercise.weightUnit}`,
        desktopOnly: items.length === 1,
      });
    }
    if (items.length === MAX_UPCOMING_SETS) break;
  }

  if (items.length === 0) return null;

  return (
    <section
      aria-label="Upcoming sets"
      className="rounded-xl border bg-surface p-4"
    >
      <h2 className="mb-2 text-sm font-semibold">
        <span className="lg:hidden">Next Set</span>
        <span className="hidden lg:inline">Upcoming</span>
      </h2>
      <WorkoutTimeline items={items} />
    </section>
  );
}
