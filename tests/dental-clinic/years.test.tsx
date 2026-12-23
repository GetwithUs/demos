import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import YearsCount from "@/sites/dental-clinic/components/YearsCount";
import { CLINIC, SOCIAL_PROOF } from "@/sites/dental-clinic/content/clinic";
import { DOCTORS } from "@/sites/dental-clinic/content/doctors";
import { yearsSince } from "@/sites/dental-clinic/lib/format";

describe("yearsSince", () => {
  it("counts calendar years", () => {
    expect(yearsSince(2013, new Date("2026-06-01T12:00:00+05:30"))).toBe(13);
    expect(yearsSince(2013, new Date("2027-03-01T12:00:00+05:30"))).toBe(14);
  });

  it("turns the year at midnight in India, wherever the visitor is", () => {
    // 11:30 pm and 12:30 am in India on either side of New Year.
    expect(yearsSince(2013, new Date("2026-12-31T18:00:00Z"))).toBe(13);
    expect(yearsSince(2013, new Date("2026-12-31T19:00:00Z"))).toBe(14);
  });
});

describe("the studio's years", () => {
  it("are counted from the year it opened, never written in", () => {
    const years = SOCIAL_PROOF.find((stat) => "yearsSince" in stat);
    expect(years).toEqual({
      yearsSince: CLINIC.since,
      label: `Caring for Dehradun, since ${CLINIC.since}`,
    });
    for (const stat of SOCIAL_PROOF) {
      if ("value" in stat) expect(stat.value).not.toMatch(/year/i);
    }
  });

  it("match the founder's story: six years in practice before she opened the studio", () => {
    const founder = DOCTORS.find((d) => d.id === "aditi-rawat")!;
    expect(founder.bio.join(" ")).toContain(`six years in a busy implant practice`);
    expect(founder.bio.join(" ")).toContain(`open Ivorine in ${CLINIC.since}`);
    expect(CLINIC.since - founder.practisingSince).toBe(6);
  });

  it("render the count from build time on the server, so hydration matches", () => {
    expect(renderToString(<YearsCount since={2013} built={12} />)).toBe("12 years");
  });
});
