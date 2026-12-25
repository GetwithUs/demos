import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import dentalDesktop from "@/assets/previews/dental-desktop.jpg";
import dentalPhone from "@/assets/previews/dental-mobile.jpg";
import skincareDesktop from "@/assets/previews/skincare-desktop.jpg";
import skincarePhone from "@/assets/previews/skincare-mobile.jpg";
import { cn } from "@/lib/cn";
import { MAIN_SITE } from "@/lib/main-site";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700", "800"] });
const text = Figtree({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "Demo websites | GetwithUs",
  description: "Two complete template websites by GetwithUs: a dental clinic and a skincare shop.",
};

type Demo = {
  href: string;
  kind: string;
  name: string;
  text: string;
  /** Shown in the preview's address bar. */
  address: string;
  /** Behind the preview, in the demo's own colours. */
  tint: string;
  desktop: StaticImageData;
  phone: StaticImageData;
};

/**
 * Previews are the demos' home pages, captured at 1440x900 (laptop) and 390x844 (phone) on
 * 21 Dec 2026 and saved at 1200x750 and 480 px wide: the same files the main site shows
 * (GetwithUs/website, src/assets/demos/). Retake them when a demo's home page changes.
 */
const DEMOS: readonly Demo[] = [
  {
    href: "/dental-clinic",
    kind: "Business website",
    name: "Ivorine Dental Studio",
    text: "A dental clinic in Dehradun: treatments with prices, doctors, smile gallery, online appointment booking and a WhatsApp assistant.",
    address: "getwithus.in/demos/dental-clinic",
    tint: "from-teal-200 to-sky-100",
    desktop: dentalDesktop,
    phone: dentalPhone,
  },
  {
    href: "/skincare",
    kind: "Online shop",
    name: "Oruvi Skin",
    text: "A skincare brand's store: shop by skin concern, product pages, cart, coupons, checkout with demo payment, order tracking and an owner dashboard.",
    address: "getwithus.in/demos/skincare",
    tint: "from-amber-100 to-rose-100",
    desktop: skincareDesktop,
    phone: skincarePhone,
  },
];

/**
 * The demo's home page in a browser frame, with the phone view in front of it. Hidden from
 * assistive technology: the card's text names and describes the demo.
 */
function Preview({ demo, eager }: { demo: Demo; eager: boolean }) {
  return (
    <div aria-hidden="true" className={cn("bg-gradient-to-br p-5 sm:p-7", demo.tint)}>
      <div className="relative pr-[13%] pb-[9%]">
        <div className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_12px_32px_-14px_rgba(0,0,0,0.3)]">
          <div className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-50 px-3 py-2">
            <span className="flex gap-1.5">
              <span className="size-2 rounded-full bg-neutral-300" />
              <span className="size-2 rounded-full bg-neutral-300" />
              <span className="size-2 rounded-full bg-neutral-300" />
            </span>
            <span className="ml-1 min-w-0 flex-1 truncate rounded-full bg-white px-3 py-0.5 text-[0.6875rem] text-neutral-600">
              {demo.address}
            </span>
          </div>
          {/* sizes: about 270 px wide on a 390 px phone, 390 px in the two-column layout. */}
          <Image
            src={demo.desktop}
            alt=""
            placeholder="blur"
            sizes="(min-width: 1064px) 390px, (min-width: 768px) 38vw, 72vw"
            className="block h-auto w-full"
            {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
          />
        </div>
        <div className="absolute right-0 bottom-0 w-[27%] overflow-hidden rounded-[14px] border-4 border-neutral-900 bg-neutral-900 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)]">
          <Image
            src={demo.phone}
            alt=""
            placeholder="blur"
            sizes="(min-width: 1064px) 120px, (min-width: 768px) 12vw, 24vw"
            className="block h-auto w-full rounded-[10px]"
          />
        </div>
      </div>
    </div>
  );
}

export default function DemosIndex() {
  return (
    <div className={cn(text.className, "min-h-dvh bg-[#f6f5f1] text-neutral-900")}>
      {/* The main site is another zone, so its links are plain <a> tags (src/lib/main-site.ts). */}
      <header className="px-5 pt-6">
        <div className="mx-auto max-w-5xl">
          <a
            href={MAIN_SITE.home}
            className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-neutral-700 underline-offset-4 hover:text-neutral-950 hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to GetwithUs
          </a>
        </div>
      </header>
      <main className="px-5 pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold tracking-wide text-neutral-600 uppercase">
            GetwithUs
          </p>
          <h1
            className={cn(
              display.className,
              "mt-3 text-[clamp(2.25rem,6vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.03em]",
            )}
          >
            Demo websites
          </h1>
          <p className="mt-4 max-w-[38em] text-lg text-neutral-600">
            Complete, working templates you can click through like a real customer. The businesses
            are made up; bookings, orders and payments are pretend.
          </p>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {DEMOS.map((demo, index) => (
              <li key={demo.href}>
                <Link
                  href={demo.href}
                  className="group block h-full overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0_18px_50px_rgba(0,0,0,0.08)]"
                >
                  <Preview demo={demo} eager={index === 0} />
                  <div className="p-7">
                    <p className="text-sm font-semibold text-neutral-600">{demo.kind}</p>
                    <h2 className={cn(display.className, "mt-1 text-2xl font-bold tracking-tight")}>
                      {demo.name}
                    </h2>
                    <p className="mt-3 text-neutral-600">{demo.text}</p>
                    <p className="mt-6 font-semibold text-neutral-900">
                      Open the demo{" "}
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <section
            aria-labelledby="demos-contact-title"
            className="mt-16 flex flex-col gap-6 rounded-3xl bg-neutral-900 px-7 py-10 text-white sm:px-10 md:flex-row md:items-center md:justify-between"
          >
            <div className="max-w-[34em]">
              <h2
                id="demos-contact-title"
                className={cn(display.className, "text-2xl font-bold tracking-tight sm:text-3xl")}
              >
                Want a website like these?
              </h2>
              <p className="mt-2 text-neutral-300">
                We build sites like these for real businesses, with your own name, content and
                photos.
              </p>
            </div>
            <a
              href={MAIN_SITE.contact}
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-white px-6 py-3 font-semibold text-neutral-900 transition-colors hover:bg-neutral-200 focus-visible:outline-white md:self-auto"
            >
              Talk to us about a site like this
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </section>
        </div>
      </main>
    </div>
  );
}
