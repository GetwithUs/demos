"use client";

import { yearsSince } from "@/sites/dental-clinic/lib/format";
import { useIsClient } from "@/sites/dental-clinic/lib/use-is-client";

/**
 * "13 years" since `since`. Renders `built` (the count when the page was built) on the server
 * and during hydration, so both match, then the count from the visitor's clock. Never less
 * than `built`: a device clock set in the past must not make the count go backwards (or below
 * zero). Use YearsSince, which works out `built`.
 */
export default function YearsCount({ since, built }: { since: number; built: number }) {
  const isClient = useIsClient();
  const years = isClient ? Math.max(built, yearsSince(since, new Date())) : built;
  return <>{`${years} years`}</>;
}
