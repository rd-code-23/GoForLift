/** Counts down to the end of a workout rest period. */
import { useEffect, useState } from 'react';

export function WorkoutRestTimer({
  endsAt,
  durationSeconds,
}: {
  endsAt: number;
  durationSeconds: number;
}) {
  const [remainingSeconds, setRemainingSeconds] = useState(durationSeconds);

  useEffect(() => {
    function updateCountdown() {
      const remaining = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setRemainingSeconds(remaining);
      if (remaining === 0) window.clearInterval(interval);
    }

    const interval = window.setInterval(updateCountdown, 100);
    updateCountdown();
    return () => window.clearInterval(interval);
  }, [endsAt]);

  const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const seconds = String(remainingSeconds % 60).padStart(2, '0');

  return (
    <div
      aria-label="Rest countdown"
      className="py-16 text-center text-6xl font-semibold tabular-nums"
      role="timer"
    >
      {minutes}:{seconds}
    </div>
  );
}
