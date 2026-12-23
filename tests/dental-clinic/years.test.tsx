// @vitest-environment jsdom
import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import YearsCount from "@/sites/dental-clinic/components/YearsCount";
import { CLINIC, SOCIAL_PROOF } from "@/sites/dental-clinic/content/clinic";
import { DOCTORS } from "@/sites/dental-clinic/content/doctors";
import { yearsSince } from "@/sites/dental-clinic/lib/format";

// Lets act() flush React's updates, as a test renderer would.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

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
});

describe("YearsCount", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  /** Server HTML from a 2026 build (13 years), hydrated in a browser whose clock says `now`. */
  async function hydrateAt(now: string) {
    const element = <YearsCount since={2013} built={13} />;
    const container = document.createElement("div");
    container.innerHTML = renderToString(element);
    document.body.append(container);
    const serverText = container.textContent;

    vi.useFakeTimers({ toFake: ["Date"], now: new Date(now) });
    const errors: unknown[] = [];
    vi.spyOn(console, "error").mockImplementation((...args) => errors.push(args));
    const root = await act(async () =>
      hydrateRoot(container, element, { onRecoverableError: (error) => errors.push(error) }),
    );
    const text = container.textContent;
    await act(async () => root.unmount());
    return { serverText, text, errors };
  }

  it("serves the build-time count, then shows the visitor's year with no hydration error", async () => {
    const { serverText, text, errors } = await hydrateAt("2027-01-02T10:00:00+05:30");
    expect(serverText).toBe("13 years");
    expect(text).toBe("14 years");
    expect(errors).toEqual([]);
  });

  it("never counts back from the build-time figure when the device clock is behind", async () => {
    for (const now of ["2020-06-01T10:00:00+05:30", "1970-01-01T10:00:00+05:30"]) {
      const { text, errors } = await hydrateAt(now);
      expect(text, now).toBe("13 years");
      expect(errors).toEqual([]);
    }
  });
});
