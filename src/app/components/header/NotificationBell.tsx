"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/custom/button";
import { type NotificationAPI } from "@/types/notification.model";
import { cn } from "@/src/lib/utils";
import { toRoute } from "@/lib/utils/toRoute";
import NotificationTypeIcon from "@/features/notifications/components/NotificationTypeIcon";
import { formatRelativeTime } from "@/features/notifications/utils/formatRelativeTime";

const POLL_INTERVAL_MS = 30_000;

export default function NotificationBell() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<NotificationAPI[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [open, setOpen] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchNotifications = async () => {
    try {
      const res = await fetch("/api/notifications?limit=10");
      if (!res.ok) {
        return;
      }
      const data = await res.json();
      setNotifications(data.notifications ?? []);
      setUnreadCount(data.unread_count ?? 0);
    } catch {
      // silently fail — don't break the UI
    }
  };

  useEffect(() => {
    void fetchNotifications();
    intervalRef.current = setInterval(fetchNotifications, POLL_INTERVAL_MS);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const markOneRead = async (id: string) => {
    await fetch(`/api/notifications/${id}`, { method: "PATCH" });
    setNotifications((prev) =>
      prev.map((n) => (n._id === id ? { ...n, is_read: true } : n)),
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  };

  const handleNotificationClick = async (n: NotificationAPI) => {
    if (!n.is_read) {
      await markOneRead(n._id);
    }
    setOpen(false);
    router.push(toRoute(n.link));
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          preset={open ? "b" : "d"}
          className={cn(
            "relative size-9 p-0 transition-colors",
            !open && "border-primary-2/50 text-primary-2 bg-white",
          )}
          aria-label="Notifications"
          aria-expanded={open}
          startIcon={<Bell className="size-4" />}
        >
          {unreadCount > 0 && (
            <span
              className={cn(
                "absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold text-white",
                open ? "bg-black" : "bg-primary-2",
              )}
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="w-120 p-3"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        {/* Header */}
        <div className="border-border flex items-center justify-between border-b px-4 py-3">
          <span className="text-subtitle-footer text-accent-6">
            Notifications
          </span>
        </div>

        {/* List */}
        <div className="mt-2 max-h-96 space-y-2 overflow-y-auto px-1 py-1">
          {notifications.length === 0 ? (
            <p className="text-accent-5 px-4 py-8 text-center text-sm">
              No notifications available
            </p>
          ) : (
            notifications.map((n) => (
              <button
                key={n._id}
                type="button"
                onClick={() => handleNotificationClick(n)}
                className={cn(
                  "w-full rounded-md p-3 text-left transition-colors",
                  n.is_read
                    ? "hover:bg-accent-2 bg-white"
                    : "bg-primary-2/10 hover:bg-primary-2/15",
                )}
              >
                <div className="flex items-center gap-2">
                  <NotificationTypeIcon
                    type={n.type}
                    className={cn(
                      "size-4 shrink-0",
                      n.is_read ? "text-accent-5" : "text-primary-2",
                    )}
                  />
                  <p
                    className={cn(
                      "truncate text-sm font-semibold",
                      n.is_read ? "text-accent-6" : "text-primary-2",
                    )}
                  >
                    {n.title}
                  </p>
                </div>
                <p className="text-accent-6 mt-1 line-clamp-2 text-xs">
                  {n.message}
                </p>
                <p className="text-accent-5 mt-2 text-xs">
                  {formatRelativeTime(n.created_at)}
                </p>
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-border border-t px-4 py-2.5 text-center">
          <Button
            type="button"
            preset="q"
            onClick={() => {
              setOpen(false);
              router.push("/notifications");
            }}
            className="text-primary-2 h-auto p-0 text-xs font-semibold"
          >
            View all notifications
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
