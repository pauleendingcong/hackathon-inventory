'use client';

import { useEffect, useRef, useState } from 'react';
import { ClockIcon, PenLine } from 'lucide-react';

import { Button } from '@/components/custom/button';
import { SelectShiftModal } from './SelectShiftModal';

import { type EmployeeDisplayTable } from '@/types/employee.model';
import { type Shift } from '@/types/shift.model';

import { formatDuration } from '@/lib/utils/formatDuration';
import { useClockContext, useShiftCategoriesContext } from '@/contexts';
import { toast } from 'sonner';
import {
  type EntryType,
  OvertimeTimeInModal,
} from '@/features/overtime-management/components/OvertimeTimeInModal';
import { ManualTimeEntryModal } from './ManualTimeEntryModal';
import { useRouter } from 'next/navigation';

type ActiveEntryType = 'shift' | 'overtime';

const JSON_CONTENT_TYPE = { 'Content-Type': 'application/json' };
const CHECKIN_ENDPOINT = '/api/time_entries/checkin';

/** Normalises an id that may be a string or an ObjectId-like value with
 * `.toString()` into a string, returning null when absent. */
function toIdString(
  value: string | { toString(): string } | null | undefined,
): string | null {
  if (!value) {
    return null;
  }
  return typeof value === 'string' ? value : value.toString();
}

export default function ClockInButton({
  employee,
  variantType = 'default',
  preselectedShift,
  disabled = false,
}: Readonly<{
  employee?: EmployeeDisplayTable;
  variantType?: 'default' | 'secondary';
  preselectedShift?: Shift;
  disabled?: boolean;
}>) {
  const router = useRouter();

  const { isRunning, elapsed, start, stop, tick, reset } = useClockContext();
  const { locations: allLocations } = useShiftCategoriesContext();

  const employeeLocations = (() => {
    const locationIds = Array.isArray(employee?.location)
      ? employee.location
      : [];
    const filtered =
      locationIds.length > 0
        ? allLocations.filter((loc) => locationIds.includes(loc._id.toString()))
        : allLocations;
    return filtered.map((loc) => ({
      id: loc._id.toString(),
      name: loc.location_name,
    }));
  })();

  const [showShiftModal, setShowShiftModal] = useState(false);
  const [showOvertimeModal, setShowOvertimeModal] = useState(false);
  const [showManualEntryModal, setShowManualEntryModal] = useState(false);

  const [activeEntry, setActiveEntry] = useState<{
    type: ActiveEntryType;
    shiftId: string | null;
    overtimeId: string | null;
    timeIn: string;
  } | null>(null);

  const lastTimeInMsRef = useRef<number | null>(null);
  const pollFailureCountRef = useRef(0);
  const timerRef = useRef({ start, stop, reset, tick, isRunning });

  useEffect(() => {
    timerRef.current = { start, stop, reset, tick, isRunning };
  }, [start, stop, reset, tick, isRunning]);

  const resolveButtonVariant = () => {
    if (isRunning) {
      return 'c';
    }
    return variantType === 'secondary' ? 'c' : 'b';
  };
  const buttonVariant = resolveButtonVariant();

  useEffect(() => {
    if (!employee?._id) {
      return;
    }

    let isMounted = true;

    // Clears any running timer + active-entry state. Used both when the server
    // reports no open entry and when the session/connection is gone — otherwise
    // a tab whose session expired (e.g. after a server restart) would keep
    // ticking a stale timer forever, since the running display is pure client
    // state and only a successful poll could ever reset it.
    const clearStaleTimer = () => {
      if (timerRef.current.isRunning || lastTimeInMsRef.current) {
        timerRef.current.stop();
        timerRef.current.reset();
        lastTimeInMsRef.current = null;
      }
      setActiveEntry(null);
    };

    // After this many consecutive failed polls, give up preserving the timer
    // and reset it. A genuine transient blip recovers well within this window.
    const MAX_POLL_FAILURES = 3;

    const checkActiveEntry = async () => {
      try {
        const res = await fetch(`/api/time_entries/${employee._id}`);
        if (!isMounted) {
          return;
        }

        // A non-OK response means the session is invalid (401/redirect) or the
        // server errored — treat it as "no active session" and clear the timer
        // rather than leaving a stale clock running.
        if (!res.ok) {
          clearStaleTimer();
          return;
        }

        pollFailureCountRef.current = 0;

        const { entry } = await res.json();

        if (entry?.time_in && entry.time_out === null) {
          const currentTimeIn = entry.time_in;

          // ✅ Adjust wall-clock UTC back to real UTC for timer
          const offsetMs = new Date().getTimezoneOffset() * -1 * 60 * 1000;
          const timeInMs = new Date(currentTimeIn).getTime() - offsetMs;

          const timeChanged =
            !lastTimeInMsRef.current ||
            Math.abs(timeInMs - lastTimeInMsRef.current) > 1000;

          if (timeChanged) {
            lastTimeInMsRef.current = timeInMs;
            timerRef.current.start(timeInMs);
          } else if (!timerRef.current.isRunning) {
            timerRef.current.start(timeInMs);
          }

          const entryType: ActiveEntryType =
            entry.is_overtime || entry.overtime_id ? 'overtime' : 'shift';

          setActiveEntry({
            type: entryType,
            shiftId: entry.shift_id ?? null,
            overtimeId: entry.overtime_id ?? null,
            timeIn: currentTimeIn,
          });
        } else {
          clearStaleTimer();
        }
      } catch {
        if (!isMounted) {
          return;
        }
        // Network/parse failure — tolerate a few transient blips, but reset
        // once they persist so the timer can't run indefinitely.
        pollFailureCountRef.current += 1;
        if (pollFailureCountRef.current >= MAX_POLL_FAILURES) {
          clearStaleTimer();
        }
      }
    };

    void checkActiveEntry();
    const pollInterval = setInterval(checkActiveEntry, 5000);
    return () => {
      isMounted = false;
      clearInterval(pollInterval);
    };
  }, [employee?._id]);

  useEffect(() => {
    if (!isRunning) {
      return;
    }
    const interval = setInterval(() => {
      timerRef.current.tick();
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const handleConfirmShift = async ({ shift }: { shift: Shift | null }) => {
    if (!employee?._id) {
      return;
    }

    if (!shift) {
      setShowShiftModal(false);
      setShowOvertimeModal(true);
      return;
    }

    const locationId = Array.isArray(employee.location)
      ? employee.location[0]
      : employee.location;

    const shiftId =
      typeof shift._id === 'string' ? shift._id : shift._id.toString();

    const payload = {
      userId: employee._id,
      locationId: locationId,
      timeZone: 'UTC',
      clickedAt: new Date(
        Date.UTC(
          new Date().getFullYear(),
          new Date().getMonth(),
          new Date().getDate(),
          new Date().getHours(),
          new Date().getMinutes(),
          0,
          0,
        ),
      ).toISOString(),
      shiftId: shiftId,
      shiftCategoryDetails: {
        _id:
          typeof shift.shift_category === 'string'
            ? shift.shift_category
            : shift.shift_category.toString(),
        ...shift.shift_category_details,
      },
      shiftVersionDetails: {
        _id: toIdString(shift.shift_version_details?._id),
        version_id: shift.version_id,
        ...shift.shift_version_details,
      },
      isOvertime: false,
    };

    const res = await fetch(CHECKIN_ENDPOINT, {
      method: 'POST',
      headers: JSON_CONTENT_TYPE,
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      toast.error(errBody?.error ?? 'Clock-in failed. Please try again.');
      return;
    }

    const { entry, state } = await res.json();

    if (entry?.time_in) {
      const timeInMs = Date.now(); // ✅ use actual now, not stored time_in
      lastTimeInMsRef.current = timeInMs;
      start(timeInMs);
      setActiveEntry({
        type: 'shift',
        shiftId: entry.shift_id ?? null,
        overtimeId: null,
        timeIn: entry.time_in,
      });

      if (state === 'late') {
        toast.warning(
          'You have been clocked in, but your attendance has been marked as late.',
        );
      }
    }

    setShowShiftModal(false);
    router.refresh();
  };

  const handleStartOvertimeTracking = async (
    justification: string,
    locationId: string,
  ) => {
    if (!employee?._id) {
      return;
    }

    const now = new Date();

    // Local time parts, constructed as UTC — no offset
    const startTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const overtimeDateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    const overtimeDetails = {
      startTime: startTimeStr,
      endTime: '',
      overtimeDate: overtimeDateStr,
      reason: justification.trim(),
    };

    const payload = {
      userId: employee._id,
      locationId: locationId,
      timeZone: 'UTC', // same as manual — no offset applied on server
      isOvertime: true,
      overtimeDetails,
    };

    try {
      const res = await fetch(CHECKIN_ENDPOINT, {
        method: 'POST',
        headers: JSON_CONTENT_TYPE,
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        toast.error(
          errBody?.error ?? 'Overtime tracking failed. Please try again.',
        );
        return;
      }

      const { entry } = await res.json();

      if (entry?.time_in) {
        const timeInMs = Date.now();
        lastTimeInMsRef.current = timeInMs;
        start(timeInMs);
        setActiveEntry({
          type: 'overtime',
          shiftId: null,
          overtimeId: entry.overtime_id ?? null,
          timeIn: entry.time_in,
        });
      }

      router.refresh();
      setShowOvertimeModal(false);
    } catch {
      // silently ignore — toast for known error branches already shown
    }
  };

  const handleManualOvertimeSubmit = async ({
    reason,
    locationId,
    startTime,
    endTime,
    entryType,
  }: {
    reason: string;
    locationId: string;
    startTime: string;
    endTime: string;
    entryType: EntryType;
  }) => {
    if (!employee?._id) {
      return;
    }

    const startDate = new Date(startTime);
    const endDate = new Date(endTime);

    const startTimeStr = `${String(startDate.getUTCHours()).padStart(2, '0')}:${String(startDate.getUTCMinutes()).padStart(2, '0')}`;
    const endTimeStr = `${String(endDate.getUTCHours()).padStart(2, '0')}:${String(endDate.getUTCMinutes()).padStart(2, '0')}`;
    const [year, month, day] = [
      startDate.getUTCFullYear(),
      startDate.getUTCMonth() + 1,
      startDate.getUTCDate(),
    ];
    const overtimeDateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    const overtimeDetails = {
      startTime: startTimeStr,
      endTime: endTimeStr,
      overtimeDate: overtimeDateStr,
      reason: reason.trim(),
      isManual: true,
    };

    const payload = {
      userId: employee._id,
      locationId: locationId,
      timeZone: 'UTC',
      isOvertime: true,
      overtimeDetails,
      manualTimeOut: endDate.toISOString(),
      entryType,
    };

    const toastId = toast.loading('Submitting overtime entry…');

    const res = await fetch(CHECKIN_ENDPOINT, {
      method: 'POST',
      headers: JSON_CONTENT_TYPE,
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      toast.error('Failed to submit overtime entry. Please try again.', {
        id: toastId,
      });
      return;
    }

    toast.success('Overtime entry submitted successfully.', { id: toastId });
    router.refresh();
    setShowOvertimeModal(false);
  };

  const MIN_OVERTIME_DURATION_MS = 60 * 60 * 1000; // 1 hour, in ms — `elapsed` is Date.now() - clockInTime, i.e. milliseconds

  const handleClockOut = async () => {
    if (activeEntry?.type !== 'overtime') {
      return;
    }
    if (!employee?._id) {
      return;
    }

    if (elapsed < MIN_OVERTIME_DURATION_MS) {
      toast.warning(
        `Overtime session is too short to record. Please work at least ${MIN_OVERTIME_DURATION_MS / (60 * 60 * 1000)} hour before stopping.`,
      );
      return;
    }

    const toastId = toast.loading('Saving overtime…');

    const now = new Date();
    const wallClockNow = new Date(
      Date.UTC(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        now.getHours(),
        now.getMinutes(),
        0,
        0,
      ),
    ).toISOString();

    const res = await fetch('/api/time_entries/checkout', {
      method: 'PATCH',
      headers: JSON_CONTENT_TYPE,
      body: JSON.stringify({
        userId: employee._id,
        timeZone: 'UTC',
        wallClockNow,
      }),
    });

    if (!res.ok) {
      toast.error('Failed to save overtime. Please try again.', {
        id: toastId,
      });
      return;
    }

    toast.success('Overtime recorded successfully.', { id: toastId });
    router.refresh();
    stop();
    reset();
    lastTimeInMsRef.current = null;
    setActiveEntry(null);
  };

  const getShiftTimeGate = ():
    | 'too_early'
    | 'too_late'
    | 'grace'
    | 'on_time'
    | 'late'
    | null => {
    if (!preselectedShift?.shift_version_details?.start_time) {
      return null;
    }

    const { start_time, end_time } = preselectedShift.shift_version_details;
    const now = new Date();

    const shiftStart = new Date(now);
    const [sh, sm] = start_time.split(':').map(Number);
    shiftStart.setHours(sh, sm, 0, 0);

    const shiftEnd = new Date(now);
    if (end_time) {
      const [eh, em] = end_time.split(':').map(Number);
      shiftEnd.setHours(eh, em, 0, 0);
    }

    const GRACE_MS = 10 * 60 * 1000;
    const nowMs = now.getTime();
    const startMs = shiftStart.getTime();
    const endMs = shiftEnd.getTime();

    if (nowMs > endMs) {
      return 'too_late';
    }
    if (nowMs < startMs - GRACE_MS) {
      return 'too_early';
    }
    if (nowMs <= startMs) {
      return 'grace';
    }
    if (nowMs <= startMs + GRACE_MS) {
      return 'on_time';
    }
    return 'late';
  };

  const handleClick = async () => {
    if (activeEntry?.type === 'overtime' && isRunning) {
      await handleClockOut();
      return;
    }

    if (activeEntry?.type === 'shift' && isRunning) {
      return;
    }

    if (preselectedShift) {
      const gate = getShiftTimeGate();

      if (gate === 'too_early' && preselectedShift.shift_version_details) {
        const { start_time } = preselectedShift.shift_version_details;
        const [h, m] = start_time.split(':').map(Number);
        const opensAt = new Date();
        opensAt.setHours(h, m - 10, 0, 0);
        toast.info(
          `Clock-in is not yet available. It opens at ${opensAt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}.`,
        );
        return;
      }

      if (gate === 'too_late') {
        toast.error(
          'This shift has already ended. Clock-in is no longer allowed.',
        );
        return;
      }

      await handleConfirmShift({ shift: preselectedShift });
      return;
    }

    setShowShiftModal(true);
  };

  const getButtonContent = () => {
    if (isRunning && activeEntry?.type === 'overtime') {
      return (
        <>
          <div className='bg-pending h-3 w-3 animate-pulse rounded-full' />
          <span className='text-muted-foreground'>
            {formatDuration(elapsed)} (OT)
          </span>
        </>
      );
    }

    if (isRunning && activeEntry?.type === 'shift') {
      return (
        <>
          <div className='bg-rejected h-3 w-3 animate-pulse' />
          <span className='text-muted-foreground'>
            {formatDuration(elapsed)}
          </span>
        </>
      );
    }

    return (
      <>
        <ClockIcon className='size-4' />
        <p className='text-normal'>Time In</p>
      </>
    );
  };

  return (
    <>
      <Button
        onClick={handleClick}
        className='flex min-w-28 items-center gap-2'
        preset={buttonVariant}
        disabled={disabled}
      >
        {getButtonContent()}
      </Button>

      {/* Manual entry button — only show when not actively clocked in and no preselected shift */}
      {!isRunning && !preselectedShift && (
        <Button
          preset='c'
          className='text-primary-2 hover:text-primary-2 border-primary-2/50 size-9 h-9 w-9 p-0'
          title='Manual time entry'
          onClick={() => setShowManualEntryModal(true)}
        >
          <PenLine className='h-4 w-4' />
        </Button>
      )}

      <SelectShiftModal
        userId={employee?._id}
        open={showShiftModal}
        onClose={() => setShowShiftModal(false)}
        onConfirm={handleConfirmShift}
      />

      <OvertimeTimeInModal
        open={showOvertimeModal}
        onClose={() => setShowOvertimeModal(false)}
        locations={employeeLocations}
        onStartTracking={handleStartOvertimeTracking}
        onSubmitManual={handleManualOvertimeSubmit}
      />

      <ManualTimeEntryModal
        employee={employee}
        open={showManualEntryModal}
        onCloseAction={() => setShowManualEntryModal(false)}
        onSuccessAction={() => {}}
      />
    </>
  );
}
