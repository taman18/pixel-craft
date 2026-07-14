import type { Metadata } from "next";
import { FAQ } from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "FAQ — PixelCraft Digital Studio",
  description:
    "Answers to common questions about PixelCraft project timelines, support, SEO, integrations, hosting, and post-launch changes.",
};

export default function FAQPage() {
  return <FAQ />;
}
