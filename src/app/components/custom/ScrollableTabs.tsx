"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/src/lib/utils";

const SCROLL_STEP = 200;
const EDGE_TOLERANCE = 1;

const ARROW_CLASS =
  "text-accent-5 hover:text-accent-6 bg-background absolute top-0 z-10 flex h-full w-8 cursor-pointer items-center justify-center";

/**
 * Wraps a TabsList so it scrolls horizontally when the tabs overflow, with
 * arrow buttons at the edges that appear only while there is more to reveal.
 */
export default function ScrollableTabs({
  children,
  className,
}: Readonly<{ children: ReactNode; className?: string }>) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }
    setCanScrollLeft(el.scrollLeft > EDGE_TOLERANCE);
    setCanScrollRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - EDGE_TOLERANCE,
    );
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }
    updateArrows();
    const observer = new ResizeObserver(updateArrows);
    observer.observe(el);
    if (el.firstElementChild) {
      observer.observe(el.firstElementChild);
    }
    return () => observer.disconnect();
  }, [updateArrows]);

  const scrollBy = (direction: 1 | -1) =>
    scrollRef.current?.scrollBy({
      left: direction * SCROLL_STEP,
      behavior: "smooth",
    });

  return (
    <div className={cn("relative min-w-0 flex-1", className)}>
      {canScrollLeft && (
        <button
          type="button"
          aria-label="Scroll tabs left"
          onClick={() => scrollBy(-1)}
          className={cn(ARROW_CLASS, "left-0")}
        >
          <ChevronLeft className="size-4" />
        </button>
      )}
      <div
        ref={scrollRef}
        onScroll={updateArrows}
        className="[scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      {canScrollRight && (
        <button
          type="button"
          aria-label="Scroll tabs right"
          onClick={() => scrollBy(1)}
          className={cn(ARROW_CLASS, "right-0")}
        >
          <ChevronRight className="size-4" />
        </button>
      )}
    </div>
  );
}
