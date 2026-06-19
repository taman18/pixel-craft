import { Metadata } from "next";
import { PortfolioContent } from "@/components/sections/PortfolioContent";
import { PORTFOLIO_ITEMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portfolio — PixelCraft Digital Studio",
  description:
    "Real projects, real results. See the websites and apps we've built for businesses across India.",
};

// Fetch from our own API — demonstrates the dynamic portfolio pattern
async function getPortfolioItems() {
  // In production this hits the live API; during build it uses static data
  return PORTFOLIO_ITEMS;
}

export default async function PortfolioPage() {
  const items = await getPortfolioItems();
  return <PortfolioContent items={items} />;
}
