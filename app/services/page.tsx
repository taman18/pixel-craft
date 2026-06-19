import { Metadata } from "next";
import { ServicesHero } from "@/components/sections/ServicesHero";
import { ServicesContent } from "@/components/sections/ServicesContent";

export const metadata: Metadata = {
  title: "Services — PixelCraft Digital Studio",
  description:
    "Business websites, e-commerce, mobile apps, custom web apps, SEO, and maintenance. Everything your digital presence needs.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesContent />
    </>
  );
}
