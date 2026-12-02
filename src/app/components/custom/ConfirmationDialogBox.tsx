import { Button } from "@/components/custom/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/app/components/ui/dialog";
import { CloseButton } from "@/features/shifts/calendar/components/shared/CloseButton";
import { Check, Loader2 } from "lucide-react";

type ConfirmationDialogBoxProps = {
  open: boolean;
  onOpenChange: () => void;
  title: string;
  subtitle: string;
  closeFn: () => void;
  confirmFn: () => void;
  isLoading?: boolean;
};

export function ConfirmationDialogBox({
  open,
  onOpenChange,
  title,
  subtitle,
  closeFn,
  confirmFn,
  isLoading = false,
}: Readonly<ConfirmationDialogBoxProps>) {
  return (
    <Dialog
      open={open}
      onOpenChange={() => {
        if (isLoading) {
          return;
        } // prevent closing (X button, outside click, Escape) while loading
        onOpenChange();
      }}
    >
      <DialogContent
        className="flex max-w-150! flex-col gap-6"
        showCloseButton={!isLoading}
      >
        <DialogHeader className="m-0">
          <DialogTitle className="text-accent-6">
            <span className="text-accent-6">{title}</span>
          </DialogTitle>
        </DialogHeader>

        {/* dialog box descriptions */}
        <p className="text-accent-5">{subtitle}</p>

        {/* buttons */}
        <div className="grid grid-cols-2 items-center gap-2">
          <CloseButton onClick={closeFn} disabled={isLoading} />
          <Button
            preset="b"
            type="button"
            onClick={confirmFn}
            className="w-full"
            disabled={isLoading}
            startIcon={
              isLoading ? <Loader2 className="animate-spin" /> : <Check />
            }
          >
            {isLoading ? null : (
              <span className="text-normal-text">Confirm Assignment</span>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
