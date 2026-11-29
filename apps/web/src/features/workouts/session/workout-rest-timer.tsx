/** Counts down to the end of a workout rest period. */
import { useEffect, useState } from 'react';

export function WorkoutRestTimer({
  endsAt,
  durationSeconds,
  onFinish,
  pausedAt,
}: {
  endsAt: number;
  durationSeconds: number;
  onFinish: () => void;
  pausedAt: number | null;
}) {
  const durationMs = durationSeconds * 1000;
  const [remainingMs, setRemainingMs] = useState(durationMs);

  useEffect(() => {
    if (pausedAt !== null) return;
    function updateCountdown() {
      const remaining = Math.max(0, Math.min(durationMs, endsAt - Date.now()));
      setRemainingMs(remaining);
      if (remaining === 0) {
        window.clearInterval(interval);
        onFinish();
      }
    }

    const interval = window.setInterval(updateCountdown, 100);
    updateCountdown();
    return () => window.clearInterval(interval);
  }, [durationMs, endsAt, onFinish, pausedAt]);

  const displayedMs =
    pausedAt === null
      ? remainingMs
      : Math.max(0, Math.min(durationMs, endsAt - pausedAt));
  const remainingSeconds = Math.ceil(displayedMs / 1000);
  const progress = durationMs > 0 ? displayedMs / durationMs : 0;
  const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const seconds = String(remainingSeconds % 60).padStart(2, '0');

  return (
    <div className="mx-auto grid aspect-square w-full max-w-56 place-items-center">
      <svg
        aria-hidden="true"
        className="col-start-1 row-start-1 size-full -rotate-90"
        fill="none"
        viewBox="0 0 100 100"
      >
        <circle
          className="stroke-border"
          cx="50"
          cy="50"
          r="46"
          strokeWidth="4"
        />
        <circle
          className="stroke-primary motion-safe:transition-[stroke-dashoffset,opacity] motion-safe:duration-100 motion-safe:ease-linear"
          cx="50"
          cy="50"
          opacity={progress > 0 ? 1 : 0}
          pathLength="1"
          r="46"
          strokeDasharray="1 1"
          strokeDashoffset={1 - progress}
          strokeLinecap="round"
          strokeWidth="4"
        />
      </svg>
      <div
        aria-label="Rest countdown"
        className="col-start-1 row-start-1 text-[3.63rem] leading-none font-semibold tabular-nums"
        role="timer"
      >
        {minutes}:{seconds}
      </div>
    </div>
  );
}
