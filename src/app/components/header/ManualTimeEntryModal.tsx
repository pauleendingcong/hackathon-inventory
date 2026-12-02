"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Loader2,
  AlertCircle,
  CheckCircle2,
  Info,
  X,
  Send,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/app/components/ui/dialog";
import { Button } from "@/components/custom/button";
import { Form } from "@/src/app/components/ui/form";
import { FormTime24HourInput } from "@/components/ui/form-ui";

import { type EmployeeDisplayTable } from "@/types/employee.model";
import {
  type ManualTimeEntryFormValues,
  manualTimeEntrySchema,
} from "@/features/time-in/schema/manualTimeEntrySchema";
import {
  createManualTimeEntry,
  getShiftsWithoutEntries,
  type ShiftWithEntryStatus,
} from "@/features/time-in/server/manualTimeEntryActions";
import { ShiftDropdown } from "./ShiftDropdown";

type Props = Readonly<{
  employee: EmployeeDisplayTable | undefined;
  open: boolean;
  onCloseAction: () => void;
  onSuccessAction?: () => void;
  shiftId?: string;
}>;
export function ManualTimeEntryModal({
  employee,
  open,
  onCloseAction,
  onSuccessAction,
  shiftId,
}: Props) {
  const [shifts, setShifts] = useState<ShiftWithEntryStatus[]>([]);
  const [loadingShifts, setLoadingShifts] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const form = useForm<ManualTimeEntryFormValues>({
    resolver: zodResolver(manualTimeEntrySchema),
    mode: "onChange",
    defaultValues: {
      shiftId: shiftId ?? "",
      date: undefined,
      timeIn: "",
      timeOut: "",
    },
  });

  const { watch, setValue, reset, handleSubmit, formState } = form;
  const selectedShiftId = watch("shiftId");

  // Fetch shifts when modal opens
  useEffect(() => {
    if (!open || !employee?._id) {
      return;
    }

    const fetchShifts = async () => {
      setLoadingShifts(true);
      setSubmitError(null);
      setSubmitSuccess(false);
      reset({
        shiftId: shiftId ?? "",
        date: undefined,
        timeIn: "",
        timeOut: "",
      });

      const result = await getShiftsWithoutEntries(employee._id);

      if (result.success && result.data) {
        setShifts(result.data);
      } else {
        setSubmitError(result.error ?? "Failed to load shifts");
      }
      setLoadingShifts(false);
    };

    void fetchShifts();
  }, [open, employee?._id, reset, shiftId]);

  // When a shift is selected, pre-fill the date
  useEffect(() => {
    if (!selectedShiftId) {
      return;
    }
    const shift = shifts.find((s) => {
      const id = typeof s._id === "string" ? s._id : s._id.toString();
      return id === selectedShiftId;
    });
    if (shift?.shift_date) {
      setValue("date", new Date(shift.shift_date), { shouldValidate: true });
    }
    // Pre-fill times from shift version
    if (shift?.shift_version_details?.start_time) {
      setValue("timeIn", shift.shift_version_details.start_time, {
        shouldValidate: true,
      });
    }
    if (shift?.shift_version_details?.end_time) {
      setValue("timeOut", shift.shift_version_details.end_time, {
        shouldValidate: true,
      });
    }
  }, [selectedShiftId, shifts, setValue]);

  const handleClose = () => {
    reset();
    setSubmitError(null);
    setSubmitSuccess(false);
    onCloseAction();
  };

  const onSubmit = async (data: ManualTimeEntryFormValues) => {
    if (!employee?._id) {
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const selectedShift = shifts.find((s) => {
      const id = typeof s._id === "string" ? s._id : s._id.toString();
      return id === data.shiftId;
    });

    if (!selectedShift) {
      setSubmitError("Selected shift not found");
      setSubmitting(false);
      return;
    }

    const locationId = Array.isArray(employee.location)
      ? employee.location[0]
      : employee.location;

    const [inH, inM] = data.timeIn.split(":").map(Number);
    const [outH, outM] = data.timeOut.split(":").map(Number);

    const timeInDate = new Date(
      Date.UTC(
        data.date.getFullYear(),
        data.date.getMonth(),
        data.date.getDate(),
        inH,
        inM,
        0,
        0,
      ),
    );

    const timeoutDate = new Date(
      Date.UTC(
        data.date.getFullYear(),
        data.date.getMonth(),
        data.date.getDate(),
        outH,
        outM,
        0,
        0,
      ),
    );

    const shiftId =
      typeof selectedShift._id === "string"
        ? selectedShift._id
        : selectedShift._id.toString();

    const shiftCategoryId =
      typeof selectedShift.shift_category === "string"
        ? selectedShift.shift_category
        : selectedShift.shift_category.toString();

    const shiftVersionIdRaw = selectedShift.shift_version_details?._id;
    const shiftVersionId = shiftVersionIdRaw
      ? shiftVersionIdRaw.toString()
      : "";

    const result = await createManualTimeEntry({
      userId: employee._id,
      locationId: locationId as string,
      shiftId,
      shiftCategoryId,
      shiftVersionId,
      timeIn: timeInDate.toISOString(),
      timeOut: timeoutDate.toISOString(),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      shiftStartTime: selectedShift.shift_version_details?.start_time ?? null,
      shiftDate: selectedShift.shift_date,
    });

    setSubmitting(false);

    if (!result.success) {
      setSubmitError(result.error ?? "Failed to create entry");
      return;
    }

    setSubmitSuccess(true);
    onSuccessAction?.();

    // Auto-close after brief success display
    setTimeout(() => {
      handleClose();
    }, 1200);
  };

  const availableShifts = shifts.filter((s) => !s.hasEntry);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="w-150">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-accent-6 flex items-center gap-2">
            <span className="text-subtitle-footer">Manual Time Entry</span>
          </DialogTitle>
        </DialogHeader>

        {/* Loading shifts */}
        {loadingShifts && (
          <div className="text-muted-foreground flex items-center justify-center gap-2 py-10">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading your shifts…
          </div>
        )}

        {/* No available shifts */}
        {!loadingShifts && availableShifts.length === 0 && !submitError && (
          <div className="rounded-lg border border-[#FF9500]/30 bg-[#FF9500]/10 p-4 text-sm text-[#B26800]">
            <div className="flex-start gap-2">
              <Info className="size-4" />
              <p className="font-medium">
                No shifts available for manual entry.
              </p>
            </div>
            <p className="mt-2">
              All of today’s shifts already have time entries, or no shifts are
              scheduled.
            </p>
          </div>
        )}

        {/* Success state */}
        {submitSuccess && (
          <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <p className="text-sm font-medium">
              Time entry created successfully!
            </p>
          </div>
        )}

        {/* Error banner */}
        {submitError && (
          <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{submitError}</span>
          </div>
        )}

        {/* Form */}
        {!loadingShifts && availableShifts.length > 0 && !submitSuccess && (
          <Form {...form}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-4"
            >
              {/* Shift selector */}
              <div className="flex flex-col space-y-2">
                <label
                  htmlFor="shift-select"
                  className="text-medium-text text-accent-6"
                >
                  Select Shift
                </label>
                <ShiftDropdown
                  options={availableShifts}
                  setValue={(shiftId: string) =>
                    setValue("shiftId", shiftId, { shouldValidate: true })
                  }
                  value={selectedShiftId}
                />

                {formState.errors.shiftId && (
                  <p className="text-destructive text-xs">
                    {formState.errors.shiftId.message}
                  </p>
                )}
              </div>

              {/* Date */}
              {/* <FormDate
                control={form.control}
                name='date'
                label='Date'
                placeholder='Select date'
              /> */}

              {/* Time range */}
              <div className="grid grid-cols-2 gap-3">
                <FormTime24HourInput
                  control={form.control}
                  name="timeIn"
                  label="Time In"
                  placeholder="00:00"
                  className="gap-1"
                />
                <FormTime24HourInput
                  control={form.control}
                  name="timeOut"
                  label="Time Out"
                  placeholder="00:00"
                  className="gap-1"
                />
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Button
                  type="button"
                  preset="c"
                  onClick={handleClose}
                  disabled={submitting}
                  startIcon={<X />}
                >
                  Cancel
                </Button>
                <Button
                  preset="b"
                  type="submit"
                  disabled={!formState.isValid || submitting}
                >
                  {submitting && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  <Send />
                  Submit Entry
                </Button>
              </div>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
