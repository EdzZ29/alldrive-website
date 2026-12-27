import type { StaticImageData } from "next/image";
import c19 from "@/public/images/customers/customer-19.webp";
import c20 from "@/public/images/customers/customer-20.webp";
import c21 from "@/public/images/customers/customer-21.webp";
import c22 from "@/public/images/customers/customer-22.webp";
import c23 from "@/public/images/customers/customer-23.webp";
import c24 from "@/public/images/customers/customer-24.webp";
import c25 from "@/public/images/customers/customer-25.webp";
import c26 from "@/public/images/customers/customer-26.webp";
import c27 from "@/public/images/customers/customer-27.webp";
import c28 from "@/public/images/customers/customer-28.webp";
import c29 from "@/public/images/customers/customer-29.webp";

/**
 * Customer photos for the gallery. Each has a 5.0 star rating badge. Add a photo by converting it to
 * public/images/customers/customer-NN.webp (720x960) and adding a line below.
 */
export const customerPhotos: { image: StaticImageData; rating: number }[] = [
  { image: c19, rating: 5.0 },
  { image: c20, rating: 5.0 },
  { image: c21, rating: 5.0 },
  { image: c22, rating: 5.0 },
  { image: c23, rating: 5.0 },
  { image: c24, rating: 5.0 },
  { image: c25, rating: 5.0 },
  { image: c26, rating: 5.0 },
  { image: c27, rating: 5.0 },
  { image: c28, rating: 5.0 },
  { image: c29, rating: 5.0 },
];
