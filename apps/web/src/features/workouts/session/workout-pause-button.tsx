/** Displays the workout pause or resume action. */
import { Button } from '@/components/ui/button';

export function WorkoutPauseButton({
  isPaused,
  onTogglePause,
  disabled,
}: {
  isPaused: boolean;
  onTogglePause: () => void;
  disabled?: boolean;
}) {
  return (
    <Button
      className="min-h-11 w-full lg:w-auto"
      disabled={disabled}
      onClick={onTogglePause}
      type="button"
      variant="outline"
    >
      {isPaused ? 'Resume Workout' : 'Pause Workout'}
    </Button>
  );
}
