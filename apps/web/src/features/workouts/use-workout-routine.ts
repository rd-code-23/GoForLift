/** Loads a workout routine with exercise names resolved for either identity. */
import { useApplicationIdentity } from '@/app/application-identity';
import { useExercises } from '@/features/exercises/exercises.query';
import { useRoutine } from '@/features/routines/api/routines.query';
import { useGuestRoutinesStore } from '@/features/routines/guest/guest-routines.store';

export function useWorkoutRoutine(routineId: string) {
  const isGuest = useApplicationIdentity().kind === 'guest';
  const userRoutineQuery = useRoutine(routineId, !isGuest);
  const guestRoutine = useGuestRoutinesStore(
    (state) =>
      state.routines.find((routine) => routine.id === routineId)?.input,
  );
  const shouldLoadGuestCatalog = isGuest && !!guestRoutine;
  const guestCatalog = useExercises(shouldLoadGuestCatalog, true);

  if (!isGuest) {
    return {
      routine: userRoutineQuery.data,
      isPending: userRoutineQuery.isPending,
    };
  }

  if (!guestRoutine) {
    return { routine: undefined, isPending: false };
  }

  const exerciseNames = new Map(
    guestCatalog.data?.exercises.map((exercise) => [
      exercise.id,
      exercise.name,
    ]),
  );

  return {
    routine: {
      ...guestRoutine,
      exercises: guestRoutine.exercises.map((exercise) => ({
        ...exercise,
        name: exerciseNames.get(exercise.exerciseId) ?? 'Exercise unavailable',
      })),
    },
    isPending: guestCatalog.isPending,
  };
}
