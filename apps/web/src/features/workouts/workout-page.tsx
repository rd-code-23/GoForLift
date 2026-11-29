/** Renders the selected routine's workout start preview. */
import { LoadingState } from '@/components/ui/loading-state';
import { PageTitle } from '@/components/ui/page-title';
import { useWorkoutRoutine } from './use-workout-routine';
import { WorkoutExerciseOverview } from './preview/workout-exercise-overview';
import { WorkoutStartCard } from './preview/workout-start-card';
import { useWorkoutSession } from './session/use-workout-session';
import { WorkoutControls } from './session/workout-controls';
import { WorkoutRestScreen } from './session/workout-rest-screen';
import { WorkoutStats } from './session/workout-stats';

export function WorkoutPage({ routineId }: { routineId: string }) {
  return <RoutineWorkout key={routineId} routineId={routineId} />;
}

function RoutineWorkout({ routineId }: { routineId: string }) {
  const { routine, isPending } = useWorkoutRoutine(routineId);
  const {
    workout,
    canPause,
    canUndo,
    isPaused,
    pausedAt,
    startWorkout,
    completeSet,
    finishRest,
    togglePause,
    undoLastSet,
  } = useWorkoutSession();

  if (isPending) {
    return <LoadingState label="Loading routine…" />;
  }

  if (!routine) {
    return <p role="alert">We couldn't load this routine.</p>;
  }

  const orderedExercises = [...routine.exercises].sort(
    (first, second) => first.position - second.position,
  );

  const totalSets = orderedExercises.reduce(
    (total, exercise) => total + exercise.sets,
    0,
  );

  const controls = (
    <WorkoutControls
      canPause={canPause}
      canUndo={canUndo}
      isFinished={workout.phase === 'finished'}
      isPaused={isPaused}
      onTogglePause={togglePause}
      onUndo={undoLastSet}
    />
  );

  if (workout.phase === 'finished') {
    return (
      <section className="mx-auto max-w-sm space-y-5">
        <PageTitle>Workout Complete</PageTitle>
        <WorkoutStats
          startedAt={workout.startedAt}
          clockStoppedAt={workout.finishedAt}
          completedSets={workout.completedSets}
          completedExercises={orderedExercises.length}
          totalSets={totalSets}
          totalExercises={orderedExercises.length}
        />
        {controls}
      </section>
    );
  }

  const { exerciseIndex, setNumber } =
    workout.phase === 'ready'
      ? { exerciseIndex: 0, setNumber: 1 }
      : workout.position;
  const currentExercise = orderedExercises[exerciseIndex];
  if (!currentExercise) return <p role="alert">No exercise is available.</p>;

  const nextExercise = orderedExercises[exerciseIndex + 1];
  const hasMoreSets = setNumber < currentExercise.sets;
  const startedAt = workout.phase === 'active' ? workout.startedAt : null;

  function completeCurrentSet() {
    if (!currentExercise) return;
    if (hasMoreSets) {
      completeSet(currentExercise.restBetweenSetsSeconds, {
        exerciseIndex,
        setNumber: setNumber + 1,
      });
    } else {
      completeSet(
        // A routine can leave between-exercise rest at zero. Use its set rest
        // in that case so switching exercises still offers a countdown.
        currentExercise.restAfterExerciseSeconds ||
          currentExercise.restBetweenSetsSeconds,
        nextExercise
          ? { exerciseIndex: exerciseIndex + 1, setNumber: 1 }
          : undefined,
      );
    }
  }

  const isResting = workout.phase === 'resting';
  const layoutClassName = isResting
    ? 'mx-auto flex min-h-[calc(100dvh-12.75rem)] w-full max-w-sm flex-col justify-center gap-5 px-4 py-8 lg:min-h-[calc(100dvh-4.75rem)] lg:max-w-lg'
    : 'mx-auto grid w-full max-w-xl items-start gap-5 lg:max-w-6xl lg:grid-cols-[minmax(9rem,13rem)_minmax(0,1fr)_minmax(9rem,13rem)]';

  return (
    <section className="space-y-5">
      {!isResting && <PageTitle>{routine.name}</PageTitle>}
      <div className={layoutClassName}>
        {isResting ? (
          <WorkoutRestScreen
            durationSeconds={workout.durationSeconds}
            endsAt={workout.endsAt}
            nextExercise={currentExercise}
            nextSetNumber={setNumber}
            onFinishRest={finishRest}
            pausedAt={pausedAt}
          />
        ) : (
          <>
            <div className="lg:col-start-2 lg:row-start-1">
              <WorkoutStartCard
                exercise={currentExercise}
                exerciseName={currentExercise.name}
                setNumber={setNumber}
                hasStarted={workout.phase === 'active'}
                isPaused={isPaused}
                onCompleteSet={completeCurrentSet}
                onStart={startWorkout}
                nextExerciseName={nextExercise?.name}
              />
            </div>
            <div className="lg:col-start-3 lg:row-start-1">
              <WorkoutStats
                startedAt={startedAt}
                clockStoppedAt={pausedAt ?? undefined}
                completedExercises={exerciseIndex}
                completedSets={
                  workout.phase === 'active' ? workout.completedSets : 0
                }
                totalExercises={orderedExercises.length}
                totalSets={totalSets}
              />
            </div>
          </>
        )}
        <div
          className={
            isResting
              ? undefined
              : 'lg:col-span-3 lg:row-start-2 lg:border-t lg:pt-4'
          }
        >
          {controls}
        </div>
        {!isResting && (
          <div className="lg:col-start-1 lg:row-start-1">
            <WorkoutExerciseOverview
              exercises={orderedExercises}
              currentExerciseIndex={exerciseIndex}
            />
          </div>
        )}
      </div>
    </section>
  );
}
