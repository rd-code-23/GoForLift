/** Shows the selected routine at the workout entry point. */
import { createFileRoute } from '@tanstack/react-router';

import { useApplicationIdentity } from '@/app/application-identity';
import { LoadingState } from '@/components/ui/loading-state';
import { PageTitle } from '@/components/ui/page-title';
import { useRoutine } from '@/features/routines/api/routines.query';
import { useGuestRoutinesStore } from '@/features/routines/guest/guest-routines.store';

export const Route = createFileRoute('/_app/workouts/$routineId')({
  component: WorkoutPage,
});

function WorkoutPage() {
  const { routineId } = Route.useParams();
  const isGuest = useApplicationIdentity().kind === 'guest';
  const routineQuery = useRoutine(routineId, !isGuest);
  const guestRoutineName = useGuestRoutinesStore(
    (state) =>
      state.routines.find((routine) => routine.id === routineId)?.input.name,
  );
  const name = isGuest ? guestRoutineName : routineQuery.data?.name;

  if (!isGuest && routineQuery.isPending) {
    return <LoadingState label="Loading routine…" />;
  }

  if (!name) {
    return <p role="alert">We couldn't load this routine.</p>;
  }

  return <PageTitle>{name}</PageTitle>;
}
