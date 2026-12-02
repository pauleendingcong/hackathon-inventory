"use client";

import Image from "next/image";
import UserAvatar from "./UserAvatar";
import ClockInButton from "./ClockInButton";
import NotificationBell from "./NotificationBell";
import { cn } from "@/src/lib/utils";
import { useSidebar } from "@/contexts/SidebarContext";
import { useUser } from "@/contexts/SessionWrapper";
import { canTrackTime } from "@/lib/utils/canTrackTime";
import { type EmployeeDisplayTable } from "@/types/employee.model";
import Link from "next/link";

interface NavbarProps {
  employee?: EmployeeDisplayTable;
}

export default function Navbar({ employee }: Readonly<NavbarProps>) {
  const { isCollapsed } = useSidebar();
  const user = useUser();

  // Observers have no shifts to clock into — hide the clock-in and
  // manual-entry controls entirely rather than letting them fail server-side.
  const showClockIn = canTrackTime(user?.role);

  return (
    <div className="border-border flex h-20 items-center border-b-2 bg-white">
      {/* LOGO - Collapses with sidebar */}
      <Link
        href="/dashboard"
        className={cn(
          "border-border relative flex h-full shrink-0 items-center justify-center border-r-2 transition-all duration-300 ease-in-out",
          isCollapsed ? "w-18" : "w-60",
        )}
      >
        {isCollapsed ? (
          // Show favicon when collapsed
          <div className="flex h-8 w-8 items-center justify-center">
            <Image
              src="/assets/favicon.ico"
              alt="Logo"
              width={24}
              height={24}
              className="object-contain"
              priority
            />
          </div>
        ) : (
          // Show full logo when expanded
          <div className="relative h-7 w-full px-4">
            <Image
              src="/assets/logo.svg"
              alt="Company Logo"
              fill
              priority
              className="object-contain"
            />
          </div>
        )}
      </Link>

      {/* RIGHT SIDE */}
      <div className="flex w-full items-center justify-between px-9">
        <div className="w-8" />

        <div className="flex items-center gap-x-4">
          {showClockIn && <ClockInButton employee={employee} />}
          <NotificationBell />
          <UserAvatar />
        </div>
      </div>
    </div>
  );
}
