/** Renders workout actions and owns the cancellation confirmation. */
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { CancelWorkoutDialog } from './cancel-workout-dialog';
import { WorkoutPauseButton } from './workout-pause-button';

export function WorkoutControls({
  canPause,
  canUndo,
  isFinished,
  isPaused,
  onTogglePause,
  onUndo,
}: {
  canPause: boolean;
  canUndo: boolean;
  isFinished: boolean;
  isPaused: boolean;
  onTogglePause: () => void;
  onUndo: () => void;
}) {
  const [isCancelOpen, setIsCancelOpen] = useState(false);

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {!isFinished && (
        <>
          <WorkoutPauseButton
            disabled={!canPause}
            isPaused={isPaused}
            onTogglePause={onTogglePause}
          />
          <Button
            className="min-h-11 w-full lg:w-auto"
            disabled={!canPause}
            onClick={() => setIsCancelOpen(true)}
            type="button"
            variant="outline"
          >
            Cancel Workout
          </Button>
          <CancelWorkoutDialog
            isOpen={isCancelOpen}
            onOpenChange={setIsCancelOpen}
          />
        </>
      )}
      <Button
        className="min-h-11 w-full lg:w-auto"
        disabled={!canUndo}
        onClick={onUndo}
        type="button"
        variant="outline"
      >
        Undo Last Set
      </Button>
    </div>
  );
}
