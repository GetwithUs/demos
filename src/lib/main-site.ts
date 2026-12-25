/**
 * Pages on the main site (GetwithUs/website), for links from the demos index.
 *
 * The main site is another zone (Next.js multi-zones), so these must be plain `<a>` tags:
 * next/link would put this app's basePath in front ("/demos/contact") and try to navigate
 * client-side, which fails across zones (node_modules/next/dist/docs/01-app/02-guides/
 * multi-zones.md, "Linking between zones"). They are absolute because these pages are also
 * served from this project's own Vercel address and its previews, where a root-relative
 * "/contact" would be a 404 and "/" would redirect back to this index.
 */
export const MAIN_SITE = {
  home: "https://getwithus.in/",
  contact: "https://getwithus.in/contact",
} as const;
