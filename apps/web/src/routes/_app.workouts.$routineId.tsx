/** Connects the workout URL to the workout feature. */
import { createFileRoute } from '@tanstack/react-router';

import { WorkoutPage } from '@/features/workouts/workout-page';

export const Route = createFileRoute('/_app/workouts/$routineId')({
  component: WorkoutRoute,
});

function WorkoutRoute() {
  const { routineId } = Route.useParams();
  return <WorkoutPage routineId={routineId} />;
}
