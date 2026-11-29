/** Confirms discarding a workout without saving it to history. */
import { useNavigate } from '@tanstack/react-router';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';

export function CancelWorkoutDialog({
  isOpen,
  onOpenChange,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const navigate = useNavigate();

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>Cancel workout?</DialogTitle>
        <DialogDescription className="mt-2">
          Your progress for this workout will be discarded, and nothing will be
          saved to History.
        </DialogDescription>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Keep Working Out
            </Button>
          </DialogClose>
          <Button
            onClick={() => void navigate({ to: '/dashboard', replace: true })}
            type="button"
            variant="destructive"
          >
            Discard Workout
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
