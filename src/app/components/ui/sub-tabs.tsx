"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "@/src/lib/utils";

/**
 * SubTabs — segmented-button style tabs for use inside page content areas.
 *
 * Visually distinct from the main nav Tabs (which use an underline indicator).
 * Sub-tabs render as a pill/segment control: inactive items are outlined,
 * the active item fills with a solid background.
 *
 * Usage is identical to the base Tabs primitives:
 *
 * ```tsx
 * <SubTabs defaultValue="shift-definition" onValueChange={setActiveTab}>
 *   <SubTabsList>
 *     <SubTabsTrigger value="shift-definition" icon={TreePalm}>Shift Definitions</SubTabsTrigger>
 *     <SubTabsTrigger value="assignments" icon={Stethoscope}>Assignments by Location</SubTabsTrigger>
 *   </SubTabsList>
 *
 *   <SubTabsContent value="shift-definition">…</SubTabsContent>
 *   <SubTabsContent value="assignments">…</SubTabsContent>
 * </SubTabs>
 * ```
 */

function SubTabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="sub-tabs"
      className={cn("flex min-h-0 flex-col gap-2", className)}
      {...props}
    />
  );
}

function SubTabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="sub-tabs-list"
      className={cn("inline-flex h-9 w-fit items-center rounded-lg", className)}
      {...props}
    />
  );
}

type SubTabsTriggerProps = React.ComponentProps<
  typeof TabsPrimitive.Trigger
> & {
  /**
   * Icon component rendered to the left of the label.
   *
   * Accepts a component type (not a pre-rendered node) so the trigger can
   * control sizing/color via className rather than fighting externally-sized SVGs.
   *
   * Optional on the primitive to keep it broadly reusable — enforce at the
   * consumer level via a typed config (e.g. `SubTabConfig`) where needed.
   */
  icon?: React.ComponentType<{ className?: string }>;
};

function SubTabsTrigger({
  className,
  icon: Icon,
  children,
  ...props
}: SubTabsTriggerProps) {
  return (
    <TabsPrimitive.Trigger
      data-slot="sub-tabs-trigger"
      className={cn(
        // base
        "inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-[15px] px-5 py-1.25 text-[14px] leading-6 font-normal whitespace-nowrap",
        // inactive
        "text-accent-5 hover:text-accent-6 hover:bg-white",
        // active  — solid fill to clearly separate from main nav underline style
        "data-[state=active]:text-primary-2 data-[state=active]:bg-accent-1 data-[state=active]:border-accent-3 data-[state=active]:border data-[state=active]:shadow-[0_1px_3px_0_rgba(0,0,0,0.10)]",
        // a11y
        "focus-visible:ring-ring/50 focus-visible:ring-2 focus-visible:outline-none",
        // disabled
        "disabled:pointer-events-none disabled:opacity-50",
        // icons
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {Icon && <Icon className="size-4 shrink-0" />}
      {children}
    </TabsPrimitive.Trigger>
  );
}

function SubTabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="sub-tabs-content"
      className={cn("relative flex-1 outline-none", className)}
      {...props}
    />
  );
}

export { SubTabs, SubTabsList, SubTabsTrigger, SubTabsContent };
export type { SubTabsTriggerProps };
