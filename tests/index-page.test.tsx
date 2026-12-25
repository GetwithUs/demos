// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import DemosIndex from "@/app/page";

// next/font and next/image need the Next.js compiler; the page's links and text do not.
vi.mock("next/font/google", () => ({
  Bricolage_Grotesque: () => ({ className: "font-display" }),
  Figtree: () => ({ className: "font-text" }),
}));
vi.mock("next/image", () => ({ default: () => null }));

function link(name: string): HTMLAnchorElement | undefined {
  return [...document.querySelectorAll("a")].find((a) => a.textContent?.trim() === name);
}

describe("the demos index", () => {
  beforeAll(() => {
    document.body.innerHTML = renderToStaticMarkup(<DemosIndex />);
  });

  // The main site is another zone. Absolute links also work on this project's own Vercel
  // address and its previews, where "/contact" would be a 404 and "/" leads back here.
  it("links back to the main site and to its contact page with absolute URLs", () => {
    expect(link("Back to GetwithUs")?.getAttribute("href")).toBe("https://getwithus.in/");
    expect(link("Talk to us about a site like this")?.getAttribute("href")).toBe(
      "https://getwithus.in/contact",
    );
  });

  it("still says the businesses are made up", () => {
    expect(document.body.textContent).toContain(
      "The businesses are made up; bookings, orders and payments are pretend.",
    );
  });
});
