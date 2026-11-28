/** Shows elapsed workout time and progress totals. */
import { useEffect, useState } from 'react';

type WorkoutStatsProps = {
  startedAt: number | null;
  totalSets: number;
  totalExercises: number;
};

export function WorkoutStats({
  startedAt,
  totalSets,
  totalExercises,
}: WorkoutStatsProps) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (startedAt === null) return;

    const timer = window.setInterval(() => {
      setElapsedSeconds(
        Math.max(0, Math.floor((Date.now() - startedAt) / 1000)),
      );
    }, 250);

    return () => window.clearInterval(timer);
  }, [startedAt]);

  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
  const seconds = String(elapsedSeconds % 60).padStart(2, '0');

  return (
    <section className="rounded-xl border bg-surface p-4">
      <h2 className="text-sm font-semibold">Workout Stats</h2>
      <dl className="mt-3 space-y-3 text-sm">
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">Elapsed</dt>
          <dd className="font-semibold tabular-nums" role="timer">
            {minutes}:{seconds}
          </dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">Total Sets</dt>
          <dd className="font-semibold">0 / {totalSets}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">Exercises</dt>
          <dd className="font-semibold">0 / {totalExercises}</dd>
        </div>
      </dl>
    </section>
  );
}
