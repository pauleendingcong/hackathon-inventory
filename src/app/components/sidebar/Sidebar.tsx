"use client";

import { Button } from "@/components/custom/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/src/lib/utils";
import SidebarContent from "./SidebarContent";
import SidebarFooter from "./SidebarFooter";
import { useSidebar } from "@/contexts/SidebarContext";

export default function Sidebar() {
  const { isCollapsed, setIsCollapsed } = useSidebar();

  return (
    <div
      className={cn(
        "border-border relative flex flex-col border-r-2 bg-white transition-all duration-300 ease-in-out",
        isCollapsed ? "w-18" : "w-60",
      )}
    >
      {/* Toggle Button - Larger Size */}
      <Button
        preset="p"
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={cn(
          "p-0",
          "border-border absolute top-9 -right-4 z-10 h-8 w-8 rounded-full border-2 bg-white shadow-md hover:bg-gray-50 hover:shadow-lg",
          "transition-all duration-300",
        )}
      >
        {isCollapsed ? (
          <ChevronRight className="h-5 w-5" />
        ) : (
          <ChevronLeft className="h-5 w-5" />
        )}
      </Button>

      {/* Scrollable content area */}
      <div
        className={cn(
          "flex flex-1 flex-col justify-between overflow-x-hidden overflow-y-auto py-8 transition-all duration-300",
          isCollapsed ? "px-0" : "px-6",
        )}
      >
        <SidebarContent isCollapsed={isCollapsed} />
        <SidebarFooter isCollapsed={isCollapsed} />
      </div>
    </div>
  );
}
