"use client";

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/**
 * A list that scrolls sideways where its items do not fit, usually on phones. A rail with no
 * links or buttons inside cannot be reached from the keyboard, so while it overflows it is a
 * tab stop, named by `label`, that the arrow keys scroll (WCAG 2.1.1; axe's
 * scrollable-region-focusable). Where everything fits it is not, so it adds no empty stop.
 */
export default function ScrollRail({
  label,
  className,
  ...props
}: { label: string } & Omit<ComponentPropsWithoutRef<"ul">, "aria-label" | "tabIndex">) {
  const ref = useRef<HTMLUListElement>(null);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Called once when observing starts, then on every resize.
    const observer = new ResizeObserver(() => setOverflows(el.scrollWidth > el.clientWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ul
      ref={ref}
      aria-label={label}
      tabIndex={overflows ? 0 : undefined}
      // Inside the outline: rails often run to the screen's edges, which would clip it.
      className={cn("focus-visible:-outline-offset-2", className)}
      {...props}
    />
  );
}
