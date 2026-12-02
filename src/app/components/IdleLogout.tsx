"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "nextjs-toploader/app";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/custom/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/src/app/components/ui/dialog";

const IDLE_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
const WARNING_AT_MS = 28 * 60 * 1000; // show warning at 28 minutes
const WARNING_DURATION_S = 120; // 2-minute countdown

const ACTIVITY_EVENTS = [
  "mousemove",
  "mousedown",
  "keydown",
  "touchstart",
  "scroll",
  "click",
] as const;

function tickCountdown(
  prev: number,
  intervalRef: React.RefObject<ReturnType<typeof setInterval> | null>,
): number {
  if (prev <= 1) {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return 0;
  }
  return prev - 1;
}

export default function IdleLogout() {
  const router = useRouter();
  const [showWarning, setShowWarning] = useState(false);
  const [countdown, setCountdown] = useState(WARNING_DURATION_S);

  const warningTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const logoutTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countdownIntervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );

  const clearTimers = useCallback(() => {
    if (warningTimerRef.current) {
      clearTimeout(warningTimerRef.current);
    }
    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current);
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }
  }, []);

  const performSignOut = useCallback(async () => {
    clearTimers();
    await authClient.signOut();
    router.push("/sign-in?reason=idle");
  }, [clearTimers, router]);

  const startCountdown = useCallback(() => {
    setCountdown((prev) => tickCountdown(prev, countdownIntervalRef));
  }, []);

  const showWarningAndStartCountdown = useCallback(() => {
    setShowWarning(true);
    setCountdown(WARNING_DURATION_S);
    countdownIntervalRef.current = setInterval(startCountdown, 1000);
  }, [startCountdown]);

  const startIdleTimers = useCallback(() => {
    clearTimers();

    warningTimerRef.current = setTimeout(
      showWarningAndStartCountdown,
      WARNING_AT_MS,
    );

    logoutTimerRef.current = setTimeout(() => {
      void performSignOut();
    }, IDLE_TIMEOUT_MS);
  }, [clearTimers, performSignOut, showWarningAndStartCountdown]);

  const resetIdle = useCallback(() => {
    setShowWarning(false);
    startIdleTimers();
  }, [startIdleTimers]);

  useEffect(() => {
    for (const e of ACTIVITY_EVENTS) {
      window.addEventListener(e, resetIdle, { passive: true });
    }
    startIdleTimers();

    return () => {
      for (const e of ACTIVITY_EVENTS) {
        window.removeEventListener(e, resetIdle);
      }
      clearTimers();
    };
  }, [resetIdle, startIdleTimers, clearTimers]);

  const minutes = Math.floor(countdown / 60);
  const seconds = String(countdown % 60).padStart(2, "0");

  return (
    <Dialog
      open={showWarning}
      onOpenChange={(open) => {
        if (!open) {
          resetIdle();
        }
      }}
    >
      <DialogContent
        className="sm:max-w-md"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>Session Expiring Soon</DialogTitle>
          <DialogDescription>
            You&apos;ve been inactive for a while. You&apos;ll be automatically
            logged out in{" "}
            <span className="text-foreground font-semibold">
              {minutes}:{seconds}
            </span>
            .
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button preset="c" onClick={performSignOut}>
            Log Out Now
          </Button>
          <Button preset="b" onClick={resetIdle}>
            Stay Logged In
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
