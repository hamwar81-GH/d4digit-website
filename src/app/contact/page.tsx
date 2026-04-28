import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact D4 Digit — Get in Touch With Our Team 2026",
  description: "Contact D4 Digit for tool requests, bug reports, partnerships, or general questions. Our team responds within 24 hours. Free digital tools platform support.",
  alternates: { canonical: absoluteUrl("/contact") },
  openGraph: { title: "Contact D4 Digit — Get in Touch 2026", description: "Contact D4 Digit for tool requests, bug reports, or partnerships.", url: absoluteUrl("/contact") },
};

export default function ContactPage() {
  return <ContactClient />;
}
