import type { StaticImageData } from "next/image";
import { PHOTOS, type Photo } from "@/sites/dental-clinic/images/photos";

/**
 * Illustrative before and after cases, shown with stock photos of models. Each pair uses one
 * "after" photo; the "before" is the same photo with a CSS filter, until a clinic using this
 * template adds its own case photos (with each patient's written consent).
 */
export type SmileCase = {
  id: string;
  title: string;
  treatment: string;
  slug: string;
  doctor: string;
  duration: string;
  story: string;
  /** The "after" photo; its alt describes the slider. */
  photo: Photo;
  /** A real "before" photo, when available. Without it the slider dulls the "after" photo. */
  before?: StaticImageData;
};

export const SMILE_CASES: SmileCase[] = [
  {
    id: "whitening",
    title: "Tea stains lifted before a wedding",
    treatment: "In-studio whitening",
    slug: "teeth-whitening",
    doctor: "Dr. Aditi Rawat",
    duration: "1 visit, 75 minutes",
    story:
      "Years of strong chai had left an even yellow tint. One in-studio session and a week of take-home top-ups brightened her smile by several shades.",
    photo: PHOTOS.smileWhitening,
  },
  {
    id: "aligners",
    title: "Crowding straightened with aligners",
    treatment: "Clear aligners",
    slug: "braces-and-aligners",
    doctor: "Dr. Kunal Bhandari",
    duration: "14 months",
    story:
      "Overlapping lower front teeth that trapped food. Twenty-eight sets of clear aligners, worn through two job changes, without anyone noticing.",
    photo: PHOTOS.smileAligners,
  },
  {
    id: "veneers",
    title: "Chipped front teeth rebuilt",
    treatment: "Six composite veneers",
    slug: "smile-makeover",
    doctor: "Dr. Aditi Rawat",
    duration: "3 visits over 2 weeks",
    story:
      "A fall from a scooter years ago left two chipped front teeth. A digital mock-up, then six composite veneers matched to the natural shade.",
    photo: PHOTOS.smileVeneers,
  },
];
