import YearsCount from "@/sites/dental-clinic/components/YearsCount";
import { yearsSince } from "@/sites/dental-clinic/lib/format";

/**
 * "13 years" since a year. The pages are static, so a count worked out only at build time
 * would go stale in a new year until the next deploy: the HTML carries the build-time count
 * and the browser updates it on load.
 *
 * Server components only. Inside a client component this would also run in the browser,
 * where `new Date()` gives the visitor's year: after New Year the browser's `built` would
 * differ from the server's and hydration would fail. There, work out `built` in the server
 * page and pass it to YearsCount.
 */
export default function YearsSince({ since }: { since: number }) {
  return <YearsCount since={since} built={yearsSince(since, new Date())} />;
}
