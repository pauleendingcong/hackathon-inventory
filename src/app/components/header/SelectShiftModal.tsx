"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/app/components/ui/dialog";
import { Button } from "@/components/custom/button";
import {
  getShiftsByEmployee,
  type ShiftWithHasEntry,
} from "@/features/time-in/server/getShiftsByEmployeeAction";
import { CircleAlert, ClockAlert, ClockCheck, Loader2 } from "lucide-react";
import { formatDate } from "@/lib/utils/formatDate";
import { useEmployeeContext } from "@/contexts";
import { ContractTypeEnum } from "@/lib/enums";

type Props = Readonly<{
  userId: string | undefined;
  open: boolean;
  onClose: () => void;
  onConfirm: (data: { shift: ShiftWithHasEntry | null }) => void;
}>;

const OVERTIME_THRESHOLD_MINUTES = 10;

export function SelectShiftModal({ userId, open, onClose, onConfirm }: Props) {
  const { employeeInfo } = useEmployeeContext();
  const [shifts, setShifts] = useState<ShiftWithHasEntry[]>([]);
  const [selectedShift, setSelectedShift] = useState<ShiftWithHasEntry | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [shouldTriggerOvertime, setShouldTriggerOvertime] = useState(false);
  const [isLate, setIsLate] = useState(false);
  const [isTooEarly, setIsTooEarly] = useState(false);
  const [allClockedIn, setAllClockedIn] = useState(false);
  const [isAbsent, setIsAbsent] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const fetchTodayShifts = async () => {
      setLoading(true);
      setShouldTriggerOvertime(false);
      setIsLate(false);
      setIsTooEarly(false);
      setAllClockedIn(false);
      setIsAbsent(false);
      setSelectedShift(null);

      try {
        const result = await getShiftsByEmployee(userId ?? "");

        if (!result.success || !result.data) {
          throw new Error(result.error ?? "Failed to fetch shifts");
        }

        const todayShifts = result.data;
        setShifts(todayShifts);

        const now = new Date();
        let suggestOvertime = false;

        if (todayShifts.length === 0) {
          suggestOvertime = true;
        } else {
          const shiftStates = todayShifts.map((shift: ShiftWithHasEntry) => {
            const shiftDate = new Date(shift.shift_date);
            const startTime = shift.shift_version_details?.start_time;
            const endTime = shift.shift_version_details?.end_time;

            if (!startTime) {
              return "unknown" as const;
            }

            const [startHour, startMinute] = startTime.split(":").map(Number);
            const shiftStart = new Date(shiftDate);
            shiftStart.setHours(startHour, startMinute, 0, 0);

            // Check if shift has ended with no clock-in → absent
            if (endTime && !shift.hasEntry) {
              const [endHour, endMinute] = endTime.split(":").map(Number);
              const shiftEnd = new Date(shiftDate);
              shiftEnd.setHours(endHour, endMinute, 0, 0);
              if (now > shiftEnd) {
                return "absent" as const;
              }
            }

            const minutesPassed =
              (now.getTime() - shiftStart.getTime()) / 60_000;

            if (minutesPassed > OVERTIME_THRESHOLD_MINUTES) {
              return "late" as const;
            }
            if (minutesPassed >= -OVERTIME_THRESHOLD_MINUTES) {
              return "available" as const;
            }
            return "too_early" as const;
          });

          const allAbsent = shiftStates.every((s) => s === "absent");
          const allLate = shiftStates.every(
            (s) => s === "late" || s === "absent",
          );
          const allTooEarly = shiftStates.every((s) => s === "too_early");

          if (allAbsent) {
            setIsAbsent(true);
          } else if (allLate) {
            suggestOvertime = true;
            setIsLate(true);
          } else if (allTooEarly) {
            setIsTooEarly(true);
          }

          if (todayShifts.every((s) => s.hasEntry)) {
            setAllClockedIn(true);
          }
        }

        setShouldTriggerOvertime(suggestOvertime);
      } catch {
        // silently ignore — shifts list stays empty on error
      } finally {
        setLoading(false);
      }
    };

    void fetchTodayShifts();
  }, [open, userId]);

  const handleConfirm = () => {
    onConfirm({ shift: selectedShift });
  };

  const handleOvertimeClick = () => {
    onConfirm({ shift: null });
  };

  const renderDisplay = () => {
    if (loading) {
      return (
        <div className="text-muted-foreground flex items-center justify-center gap-2 pt-4 pb-8">
          <Loader2 className="h-4 w-4 animate-spin" />
          Checking if you have any shifts assigned today…
        </div>
      );
    } else if (shifts.length === 0) {
      return (
        <div className="space-y-4">
          <div className="bg-alert/10 border-alert/20 rounded-lg border p-4">
            <div className="flex items-center gap-2">
              <CircleAlert className="text-alert size-4 shrink-0" />
              <p className="text-alert font-medium">
                No scheduled shifts for today
              </p>
            </div>
            <p className="text-alert/80 mt-1 text-sm">
              You currently have no assigned shifts. You&apos;ll be notified
              when a shift is scheduled.
            </p>
          </div>

          {employeeInfo?.contract.contract_type === ContractTypeEnum.FIXED && (
            <Button
              preset="b"
              onClick={handleOvertimeClick}
              className="bg-undo-served hover:bg-undo-served/90 active:bg-undo-served/90 w-full text-white"
              startIcon={<ClockAlert className="size-4" />}
            >
              Track Overtime
            </Button>
          )}
        </div>
      );
    } else {
      return (
        <>
          {(isTooEarly || (shouldTriggerOvertime && !isLate)) && (
            <div className="rounded-lg border border-[#FF9500]/30 bg-[#FF9500]/10 p-3 text-[#B26800]">
              <div className="flex items-center gap-3">
                <CircleAlert className="size-4 shrink-0" />
                <p className="text-sm font-medium">
                  Clock-in not available yet
                </p>
              </div>
              <p className="mt-1 text-sm">
                {`Clock-in is only available ${OVERTIME_THRESHOLD_MINUTES} minutes before your scheduled shift. Please try again later.`}
              </p>
            </div>
          )}

          {isLate && !allClockedIn && (
            <div className="bg-rejected/10 border-rejected/20 rounded-lg border p-3">
              <div className="flex items-center gap-3">
                <CircleAlert className="text-rejected size-4 shrink-0" />
                <p className="text-rejected text-sm font-medium">
                  Late clock-in detected
                </p>
              </div>
              <p className="text-rejected/80 mt-1 text-sm">
                You are beyond the {OVERTIME_THRESHOLD_MINUTES}-minute grace
                period. Your attendance will be marked as late.
              </p>
            </div>
          )}

          {allClockedIn && (
            <div className="bg-alert/10 border-alert/20 rounded-lg border p-3">
              <div className="flex items-center gap-3">
                <CircleAlert className="text-alert size-4 shrink-0" />
                <p className="text-alert text-sm font-medium">
                  Already clocked in
                </p>
              </div>
              <p className="text-alert/80 mt-1 text-sm">
                You have already clocked in for all your shifts today.
              </p>
            </div>
          )}

          <div>
            <p className="text-muted-foreground mb-2 text-sm font-medium tracking-wide">
              Select Shift
            </p>
            <div className="space-y-2">
              {shifts.map((shift) => {
                const shiftId =
                  typeof shift._id === "string"
                    ? shift._id
                    : shift._id.toString();
                const shiftEndTime = shift.shift_version_details?.end_time;
                const shiftDateVal = new Date(shift.shift_date);
                const isShiftAbsent = (() => {
                  if (!shiftEndTime || shift.hasEntry) {
                    return false;
                  }
                  const [eh, em] = shiftEndTime.split(":").map(Number);
                  const end = new Date(shiftDateVal);
                  end.setHours(eh, em, 0, 0);
                  return new Date() > end;
                })();
                const timeBlocked =
                  isTooEarly || (shouldTriggerOvertime && !isLate);
                const blocked = timeBlocked || shift.hasEntry || isShiftAbsent;
                const isSelected =
                  !blocked &&
                  selectedShift &&
                  (typeof selectedShift._id === "string"
                    ? selectedShift._id === shiftId
                    : selectedShift._id.toString() === shiftId);

                const shiftDate = new Date(shift.shift_date);
                const startTime = shift.shift_version_details?.start_time ?? "";
                const endTime = shift.shift_version_details?.end_time ?? "";
                const categoryName =
                  shift.shift_category_details?.shift_category_name ?? "Shift";
                const locationName = shift.location_name ?? "";

                const shiftButtonClass = () => {
                  if (blocked) {
                    return "cursor-not-allowed opacity-40";
                  }
                  if (isSelected) {
                    return "border-primary-3 bg-accent-2";
                  }
                  return "border-border hover:border-primary-3 hover:bg-accent-2";
                };

                return (
                  <button
                    key={shiftId}
                    type="button"
                    disabled={blocked}
                    onClick={() => !blocked && setSelectedShift(shift)}
                    className={`w-full rounded-lg border px-4 py-3 text-left transition-colors ${shiftButtonClass()}`}
                  >
                    <div className="grid grid-cols-2 items-center gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-accent-6 font-medium">
                          {categoryName}
                        </span>
                        {isShiftAbsent && (
                          <span className="bg-accent-4 rounded-full border px-2 py-0.5 text-xs text-white">
                            Absent
                          </span>
                        )}
                        {!isShiftAbsent && shift.hasEntry && (
                          <span className="text-muted-foreground rounded-full border px-2 py-0.5 text-xs">
                            Already clocked in
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        {locationName && (
                          <span className="text-muted-foreground flex items-center gap-1 text-sm">
                            {locationName}
                          </span>
                        )}
                        <span className="text-muted-foreground text-sm">
                          {formatDate(shiftDate)} • {startTime} – {endTime}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            {employeeInfo?.contract.contract_type ===
              ContractTypeEnum.FIXED && (
              <Button
                preset="b"
                onClick={handleOvertimeClick}
                disabled={!!selectedShift}
                className="bg-undo-served hover:bg-undo-served/90 flex-1 text-white"
                startIcon={<ClockAlert className="size-4" />}
              >
                Track Overtime
              </Button>
            )}

            <Button
              preset="b"
              onClick={handleConfirm}
              disabled={
                !selectedShift ||
                selectedShift.hasEntry ||
                isTooEarly ||
                isAbsent ||
                (shouldTriggerOvertime && !isLate)
              }
              className="hover:bg-primary-2/90 flex-1 text-white"
              startIcon={<ClockCheck className="size-4" />}
            >
              Clock In
            </Button>
          </div>
        </>
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-180">
        <DialogHeader className="mb-6">
          <DialogTitle>
            <span className="text-subtitle-footer">Select Your Shift</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">{renderDisplay()}</div>
      </DialogContent>
    </Dialog>
  );
}
