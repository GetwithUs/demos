import { describe, expect, it } from "vitest";
import { MAIN_SITE } from "@/lib/main-site";

describe("links to the main site from the demos index", () => {
  it("are absolute, so they work on this project's own address as well as getwithus.in", () => {
    expect(MAIN_SITE.home).toBe("https://getwithus.in/");
    expect(MAIN_SITE.contact).toBe("https://getwithus.in/contact");
  });

  it("point outside this app's basePath", () => {
    for (const href of Object.values(MAIN_SITE)) {
      expect(new URL(href).pathname.startsWith("/demos")).toBe(false);
    }
  });
});
