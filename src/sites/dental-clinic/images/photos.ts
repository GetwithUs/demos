import type { StaticImageData } from "next/image";
import consultation from "@/sites/dental-clinic/images/consultation.jpg";
import digitalScan from "@/sites/dental-clinic/images/digital-scan.jpg";
import hero from "@/sites/dental-clinic/images/hero.jpg";
import kids from "@/sites/dental-clinic/images/kids.jpg";
import smileAligners from "@/sites/dental-clinic/images/smile-aligners.jpg";
import smileVeneers from "@/sites/dental-clinic/images/smile-veneers.jpg";
import smileWhitening from "@/sites/dental-clinic/images/smile-whitening.jpg";
import sterilisation from "@/sites/dental-clinic/images/sterilisation.jpg";
import lounge from "@/sites/dental-clinic/images/studio-lounge.jpg";
import studioRoom from "@/sites/dental-clinic/images/studio-room.jpg";

/** A photo and the alt text that describes it. */
export type Photo = { src: StaticImageData; alt: string };

/**
 * Every photo the clinic's pages share, each with one alt text. Pages and content use these
 * instead of importing the files, so swapping a photo means rewriting its alt here, once.
 * Doctor portraits are not listed: their alt is built from the doctor's name (doctors.ts).
 */
export const PHOTOS = {
  hero: {
    src: hero,
    alt: "A smiling patient chatting with her dentist in a bright treatment room at Ivorine",
  },
  lounge: {
    src: lounge,
    alt: "The calm waiting area at Ivorine, with a 'Smile like you mean it' sign and an olive tree",
  },
  studioRoom: {
    src: studioRoom,
    alt: "A bright treatment room with a modern dental chair by a large window",
  },
  sterilisation: {
    src: sterilisation,
    alt: "A drawer of instruments in sealed sterilisation pouches, ready to be opened at the chair",
  },
  digitalScan: { src: digitalScan, alt: "A dentist reviewing 3D scans of a patient's teeth" },
  consultation: { src: consultation, alt: "A dentist showing a patient an X-ray on a screen" },
  kids: { src: kids, alt: "A dentist gently checking a child's teeth" },
  smileWhitening: { src: smileWhitening, alt: "A close-up of a bright, white smile" },
  smileAligners: { src: smileAligners, alt: "A close-up of an even, straight smile" },
  smileVeneers: {
    src: smileVeneers,
    alt: "A close-up of a smile with brighter front teeth after veneers",
  },
} as const satisfies Record<string, Photo>;
