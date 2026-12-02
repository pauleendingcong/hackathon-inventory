"use client";

import { BriefcaseBusiness, Clock, MapPin } from "lucide-react";
import {
  type DayButton,
  DayPicker,
  getDefaultClassNames,
} from "react-day-picker";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/src/lib/utils";
import { Button, buttonVariants } from "@/components/custom/button";
import { type Shift } from "@/types/shift.model";
import { type LeaveDay } from "@/features/shifts/components/widgets/DashboardCalendar";
import { type Holiday } from "@/types/holiday.model";
import { getLeaveColor } from "@/features/leave-management/utils/getLeaveColor";
import { useEffect, useMemo, useRef } from "react";
import { ShiftCalendarRoot } from "@/features/shifts/calendar/components/ShiftCalendarRoot";
import { ShiftCalendarChevron } from "@/features/shifts/calendar/components/ShiftCalendarChevron";
import { createDayButton } from "@/features/shifts/calendar/components/ShiftCalendarDayButton";
import { ShiftCalendarWeekNumber } from "@/features/shifts/calendar/components/ShiftCalendarWeekNumber";

function ShiftCalendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "p",
  formatters,
  components,
  shiftsByDate,
  holidaysByDate,
  leavesByDate,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: NonNullable<React.ComponentProps<typeof Button>["preset"]>;
  shiftsByDate?: Map<string, Shift[]>;
  holidaysByDate?: Map<string, Holiday>;
  leavesByDate?: Map<string, LeaveDay>;
}) {
  const defaultClassNames = getDefaultClassNames();

  const DayButtonComponent = useMemo(
    () => createDayButton(shiftsByDate, holidaysByDate, leavesByDate),
    [shiftsByDate, holidaysByDate, leavesByDate],
  );

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "bg-background group/calendar in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className,
      )}
      captionLayout={captionLayout}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString("default", { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "flex gap-4 flex-col md:flex-row relative",
          defaultClassNames.months,
        ),
        month: cn("flex flex-col w-full gap-4 mt-4", defaultClassNames.month),
        nav: cn(
          "flex items-center gap-1 w-full absolute top-0 inset-x-0 justify-between",
          defaultClassNames.nav,
        ),
        button_previous: cn(
          buttonVariants({ preset: buttonVariant }),
          "size-(--cell-size) aria-disabled:opacity-50 p-0 select-none",
          defaultClassNames.button_previous,
        ),
        button_next: cn(
          buttonVariants({ preset: buttonVariant }),
          "size-(--cell-size) aria-disabled:opacity-50 p-0 select-none",
          defaultClassNames.button_next,
        ),
        month_caption: cn(
          "flex items-center justify-center h-(--cell-size) w-full px-(--cell-size)",
          defaultClassNames.month_caption,
        ),
        dropdowns: cn(
          "w-full flex items-center text-sm font-medium justify-center h-(--cell-size) gap-1.5",
          defaultClassNames.dropdowns,
        ),
        dropdown_root: cn(
          "relative has-focus:border-ring border border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] rounded-md",
          defaultClassNames.dropdown_root,
        ),
        dropdown: cn(
          "absolute bg-popover inset-0 opacity-0",
          defaultClassNames.dropdown,
        ),
        caption_label: cn(
          "select-none font-medium",
          captionLayout === "label"
            ? "text-sm"
            : "rounded-md pl-2 pr-1 flex items-center gap-1 text-sm h-8 [&>svg]:text-muted-foreground [&>svg]:size-3.5",
          defaultClassNames.caption_label,
        ),
        table: "w-full border-collapse",
        weekdays: cn("flex pb-4", defaultClassNames.weekdays),
        weekday: cn(
          "text-muted-foreground rounded-md flex-1 font-normal text-sm 2xl:text-base select-none",
          defaultClassNames.weekday,
        ),
        weeks: cn("flex flex-col gap-4", defaultClassNames.weeks),
        week: cn("flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "select-none w-(--cell-size)",
          defaultClassNames.week_number_header,
        ),
        week_number: cn(
          "text-[0.8rem] select-none text-muted-foreground",
          defaultClassNames.week_number,
        ),
        day: cn(
          "relative w-full p-0 text-center group/day select-none",
          props.showWeekNumber,
          defaultClassNames.day,
        ),
        range_start: cn(
          "rounded-l-md bg-accent",
          defaultClassNames.range_start,
        ),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn("rounded-r-md bg-accent", defaultClassNames.range_end),
        today: cn(defaultClassNames.today),
        outside: cn(
          "text-muted-foreground aria-selected:text-muted-foreground",
          defaultClassNames.outside,
        ),
        disabled: cn(
          "text-muted-foreground opacity-50",
          defaultClassNames.disabled,
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ShiftCalendarRoot,
        Chevron: ShiftCalendarChevron,
        DayButton: DayButtonComponent,
        WeekNumber: ShiftCalendarWeekNumber,
        ...components,
      }}
      {...props}
    />
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  shiftsByDate,
  leavesByDate,
  holidaysByDate,
  ...props
}: React.ComponentProps<typeof DayButton> & {
  shiftsByDate?: Map<string, Shift[]>;
  leavesByDate?: Map<string, LeaveDay>;
  holidaysByDate?: Map<string, Holiday>;
}) {
  const defaultClassNames = getDefaultClassNames();

  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (modifiers.focused) {
      ref.current?.focus();
    }
  }, [modifiers.focused]);

  const dateKey = day.date.toDateString();
  const holiday = holidaysByDate?.get(dateKey);

  const leaveDay = leavesByDate?.get(dateKey);
  const leaveHex = leaveDay?.leave.leaveType
    ? getLeaveColor(leaveDay.leave.leaveType)
    : null;

  const isHoliday = modifiers.holiday;

  const tooltipContent = useMemo(() => {
    if (leaveDay) {
      return `${leaveDay.leave.leaveType}: ${leaveDay.leave.reason}`;
    }
    if (isHoliday) {
      return holiday?.name ?? null;
    }
    return null;
  }, [leaveDay, holiday, isHoliday]);

  const shiftTooltips = useMemo(() => {
    const shifts = shiftsByDate?.get(dateKey) ?? [];
    return shifts.map((shift) => ({
      id: shift._id.toString(),
      name: shift.shift_category_details?.shift_category_name ?? "Shift",
      color: shift.shift_version_details?.background_color ?? "#95B400",
      time: shift.shift_version_details
        ? `${shift.shift_version_details.start_time} - ${shift.shift_version_details.end_time}`
        : null,
      location: shift.location_name ?? null,
    }));
  }, [shiftsByDate, dateKey]);

  return (
    <div className={cn("flex w-full items-center justify-center")}>
      <Button
        ref={ref}
        preset="p"
        data-day={day.date.toLocaleDateString()}
        data-selected-single={
          modifiers.selected &&
          !modifiers.range_start &&
          !modifiers.range_end &&
          !modifiers.range_middle
        }
        data-range-start={modifiers.range_start}
        data-range-end={modifiers.range_end}
        data-range-middle={modifiers.range_middle}
        className={cn(
          "relative flex h-7 w-full cursor-default flex-col items-center justify-center gap-0 rounded-full p-0 leading-none font-normal hover:bg-transparent",
          defaultClassNames.day,
          className,
        )}
        {...props}
      >
        <TooltipProvider delayDuration={150}>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex flex-col items-center gap-2">
                {/* ===== DATE NUMBER ===== */}
                <div
                  className={cn(
                    "text-normal-text flex size-7 items-center justify-center transition-colors",
                    modifiers.today &&
                      "bg-accent-3 border-accent-4/50 font-semiboldck rounded-lg border",
                  )}
                >
                  {day.date.getDate()}
                </div>

                {/* ===== DOTS BELOW DATE ===== */}
                <div className="flex items-center gap-0.5">
                  {/* Holiday dot — filled */}
                  {isHoliday && (
                    <div
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: "#00136E" }}
                    />
                  )}
                  {/* One dot per shift — filled */}
                  {shiftTooltips.map((s) => (
                    <div
                      key={s.id}
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: s.color }}
                    />
                  ))}
                  {/* Leave dot — hollow ring */}
                  {leaveHex && (
                    <div
                      className="size-1.5 rounded-full"
                      style={{ border: `1.5px solid ${leaveHex}` }}
                    />
                  )}
                </div>
              </div>
            </TooltipTrigger>

            {(tooltipContent ?? shiftTooltips.length > 0) && (
              <TooltipContent side="right" align="center">
                {shiftTooltips.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    {shiftTooltips.map((s, i) => (
                      <div key={s.id} className="flex flex-col gap-1">
                        {i > 0 && <hr className="border-border" />}
                        <div className="flex items-center gap-1.5">
                          <BriefcaseBusiness className="text-accent-5 size-3 shrink-0" />
                          <div
                            className="size-2 shrink-0 rounded-full"
                            style={{ backgroundColor: s.color }}
                          />
                          <span className="text-accent-6 text-xs font-medium">
                            {s.name}
                          </span>
                        </div>
                        {s.time && (
                          <div className="flex items-center gap-1.5">
                            <Clock className="text-accent-5 size-3 shrink-0" />
                            <span className="text-accent-6 text-xs">
                              {s.time}
                            </span>
                          </div>
                        )}
                        {s.location && (
                          <div className="flex items-center gap-1.5">
                            <MapPin className="text-accent-5 size-3 shrink-0" />
                            <span className="text-accent-6 text-xs">
                              {s.location}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs">{tooltipContent}</span>
                )}
              </TooltipContent>
            )}
          </Tooltip>
        </TooltipProvider>
      </Button>
    </div>
  );
}

export { ShiftCalendar, CalendarDayButton };
