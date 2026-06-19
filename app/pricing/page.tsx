import { Metadata } from "next";
import { PricingContent } from "@/components/sections/PricingContent";

export const metadata: Metadata = {
  title: "Pricing — PixelCraft Digital Studio",
  description:
    "Transparent pricing for websites, web apps, and mobile apps. No surprises — just results.",
};

export default function PricingPage() {
  return <PricingContent />;
}
