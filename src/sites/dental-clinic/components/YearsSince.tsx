import YearsCount from "@/sites/dental-clinic/components/YearsCount";
import { yearsSince } from "@/sites/dental-clinic/lib/format";

/**
 * "13 years" since a year, for server components. The pages are static, so a count worked out
 * only at build time would go stale in a new year until the next deploy: the HTML carries the
 * build-time count and the browser updates it on load.
 */
export default function YearsSince({ since }: { since: number }) {
  return <YearsCount since={since} built={yearsSince(since, new Date())} />;
}
