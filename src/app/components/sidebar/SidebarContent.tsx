"use client";

import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useEmployeeContext, useLocationContext } from "@/contexts";
import { useUser } from "@/contexts/SessionWrapper";
import { RoleEnum, ContractTypeEnum } from "@/lib/enums";
import { cn } from "@/src/lib/utils";
import {
  Bell,
  Blocks,
  BookAudio,
  CalendarSync,
  ChartColumn,
  ClockFading,
  FileText,
  FileUser,
  // Globe,
  MapPin,
  UserLock,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type JSX, useEffect, useState, useMemo } from "react";

type GroupKey = "GENERAL" | "SETTINGS";

export interface SidebarProps {
  isCollapsed: boolean;
}

// Helper to check if a value is a valid MongoDB ObjectId
const isValidObjectId = (value: unknown): value is string => {
  return typeof value === "string" && /^[a-fA-F0-9]{24}$/.test(value);
};

export default function SidebarContent({
  isCollapsed,
}: Readonly<SidebarProps>) {
  const user = useUser();
  const { employeeInfo } = useEmployeeContext();
  const [isMounted, setIsMounted] = useState(false);

  const pathname = usePathname();
  const { currentLocation } = useLocationContext();

  const group: GroupKey[] = ["GENERAL", "SETTINGS"];

  // Ensure component is mounted before using employeeInfo to avoid hydration issues
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Build roles arrays conditionally using useMemo to stabilize them
  // Use spread operator to add STAFF role only for fixed employees
  const leaveManagementRoles = useMemo(
    () => [
      RoleEnum.ADMIN,
      RoleEnum.LOCATION_LEAD,
      ...(isMounted && employeeInfo?.contract.contract_type
        ? [RoleEnum.STAFF]
        : []),
    ],
    [isMounted, employeeInfo?.contract.contract_type],
  );

  const overtimeManagementRoles = useMemo(
    () => [
      RoleEnum.ADMIN,
      RoleEnum.LOCATION_LEAD,
      ...(isMounted &&
      employeeInfo?.contract.contract_type === ContractTypeEnum.FIXED
        ? [RoleEnum.STAFF]
        : []),
    ],
    [isMounted, employeeInfo?.contract.contract_type],
  );

  const groupItems: Record<
    GroupKey,
    { title: string; icon?: JSX.Element; link: string; roles?: string[] }[]
  > = {
    GENERAL: [
      {
        title: "Dashboard",
        icon: <Blocks size={16} strokeWidth={1.5} />,
        link: "/dashboard",
      },
      {
        title: "Notifications",
        icon: <Bell size={16} strokeWidth={1.5} />,
        link: "/notifications",
        roles: [RoleEnum.ADMIN, RoleEnum.LOCATION_LEAD, RoleEnum.STAFF],
      },
      {
        title: "Location Management",
        icon: <MapPin size={16} strokeWidth={1.5} />,
        link: "/locations",
        roles: [RoleEnum.ADMIN],
      },
      {
        title: "Shift Management",
        icon: <CalendarSync size={16} strokeWidth={1.5} />,
        link: "/shifts",
        roles: [
          RoleEnum.ADMIN,
          RoleEnum.LOCATION_LEAD,
          RoleEnum.STAFF,
          RoleEnum.OBSERVER,
        ],
      },
      {
        title: "Employee Management",
        icon: <FileUser size={16} strokeWidth={1.5} />,
        link: "/employees",
        roles: [RoleEnum.ADMIN, RoleEnum.LOCATION_LEAD],
      },
      {
        title: "Leave Management",
        icon: <FileText size={16} strokeWidth={1.5} />,
        link: "/leave-management",
        roles: leaveManagementRoles,
      },
      {
        title: "Overtime Management",
        icon: <ClockFading size={16} strokeWidth={1.5} />,
        link: "/overtime-management",
        roles: overtimeManagementRoles,
      },
      {
        title: "Account Management",
        icon: <UserLock size={16} strokeWidth={1.5} />,
        link: "/account-management",
        roles: [RoleEnum.LOCATION_LEAD, RoleEnum.STAFF],
      },
      {
        title: "Reports & Analytics",
        icon: <ChartColumn size={16} strokeWidth={1.5} />,
        link: "/reports",
        roles: [RoleEnum.ADMIN, RoleEnum.LOCATION_LEAD],
      },
    ],
    SETTINGS: [
      // {
      //   title: 'Integrations',
      //   icon: <Workflow size={16} strokeWidth={1.5} />,
      //   link: '/integrations',
      //   roles: [RoleEnum.ADMIN],
      // },
      // {
      //   title: 'Global Parameters',
      //   icon: <Globe size={16} strokeWidth={1.5} />,
      //   link: '/global-parameters',
      //   roles: [RoleEnum.ADMIN, RoleEnum.LOCATION_LEAD, RoleEnum.STAFF],
      // },
      // {
      //   title: 'Roles & Permissions',
      //   icon: <UserCog size={16} strokeWidth={1.5} />,
      //   link: '/roles-permissions',
      //   roles: [RoleEnum.ADMIN],
      // },
      {
        title: "Audit Logs",
        icon: <BookAudio size={16} strokeWidth={1.5} />,
        link: "/audit-logs",
        roles: [RoleEnum.ADMIN],
      },
      // The admin console (/admin-console) is deliberately absent. It writes
      // past every compliance rule, so it is reached by URL only — the page
      // guard and `withAdminAction` are what actually restrict it.
    ],
  };

  // Helper for item visibility
  const canView = (roles?: string[]) =>
    !roles || (user && roles.includes(user.role));

  // Only the all-locations roles carry the selected location across nav links —
  // a location lead is already scoped to their own location.
  const usesLocationFilter =
    user?.role === RoleEnum.ADMIN || user?.role === RoleEnum.OBSERVER;

  const visibleGroups = group.filter((groupName) =>
    groupItems[groupName].some((item) => canView(item.roles)),
  );

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex w-full flex-col">
        {group.map((item, idx) => {
          const visibleItems = groupItems[item].filter((i) => canView(i.roles));

          if (visibleItems.length === 0) {
            return null;
          }

          return (
            <div key={item} className="w-full space-y-2">
              {/* Group label — hidden when collapsed */}
              <h1
                className={cn(
                  "text-normal-text text-accent-5 overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out",
                  isCollapsed ? "max-h-0 opacity-0" : "max-h-6 opacity-100",
                )}
              >
                {item}
              </h1>

              <div
                className={cn(
                  "flex w-full flex-col",
                  isCollapsed ? "gap-1" : "gap-4",
                )}
              >
                {visibleItems.map((subItem) => {
                  const collapsedIconCls = cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    pathname === subItem.link
                      ? "bg-primary-2/10 text-primary-2"
                      : "hover:bg-primary-2/10",
                  );

                  return (
                    <Tooltip
                      key={subItem.title}
                      disableHoverableContent={!isCollapsed}
                    >
                      <TooltipTrigger asChild>
                        <Link
                          href={{
                            pathname: subItem.link,
                            ...(usesLocationFilter &&
                              isValidObjectId(currentLocation) && {
                                query: { location: currentLocation },
                              }),
                          }}
                          className={cn(
                            "flex w-full items-center transition-all duration-200",
                            isCollapsed
                              ? "h-10 justify-center gap-0"
                              : "hover:text-primary-2 cursor-pointer gap-2",
                            !isCollapsed &&
                              pathname === subItem.link &&
                              "text-primary-2 font-medium",
                          )}
                        >
                          <div
                            className={cn(
                              "shrink-0",
                              isCollapsed ? collapsedIconCls : "size-4",
                            )}
                          >
                            {subItem.icon}
                          </div>
                          {/* Label — fades and collapses horizontally */}
                          <span
                            className={`text-normal-text ${cn(
                              "overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out",
                              isCollapsed
                                ? "w-0 opacity-0"
                                : "w-auto opacity-100",
                            )}`}
                          >
                            {subItem.title}
                          </span>
                        </Link>
                      </TooltipTrigger>
                      {isCollapsed && (
                        <TooltipContent side="right" className="ml-2">
                          <p>{subItem.title}</p>
                        </TooltipContent>
                      )}
                    </Tooltip>
                  );
                })}
              </div>

              {idx < visibleGroups.length - 1 && <Separator className="my-6" />}
            </div>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
