import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/providers/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navbar } from "@/components/ui/Navbar";
import { UrgencyBanner } from "@/components/ui/UrgencyBanner";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "PixelCraft — Digital Studio",
  description:
    "PixelCraft builds high-converting websites and apps for Indian businesses. Fast delivery, premium design, real results.",
  openGraph: {
    title: "PixelCraft — Digital Studio",
    description: "We build digital experiences that convert visitors into clients.",
    siteName: "PixelCraft",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PixelCraft — Digital Studio",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-canvas text-ink antialiased">
        <SmoothScrollProvider>
          {/* Urgency banner — above everything */}
          <UrgencyBanner />

          {/* Global overlays */}
          <CustomCursor />
          <ScrollProgress />
          <Navbar />

          {/* Floating WhatsApp button */}
          <WhatsAppFloat />

          {/* Page content */}
          <main id="main-content">{children}</main>

          {/* Shared footer on all pages */}
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
