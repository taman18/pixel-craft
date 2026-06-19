import { Metadata } from "next";
import { ContactContent } from "@/components/sections/ContactContent";

export const metadata: Metadata = {
  title: "Contact — PixelCraft Digital Studio",
  description:
    "Get in touch. We'll reply within 24 hours with a custom plan for your project.",
};

export default function ContactPage() {
  return <ContactContent />;
}
