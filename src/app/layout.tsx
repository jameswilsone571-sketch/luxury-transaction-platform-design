import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Prestige Exchange — Luxury Exchanged. Trust Delivered.",
    template: "%s | Prestige Exchange",
  },
  description:
    "A discreet, professionally managed service for high-value exchanges, with personal collection, delivery and private transaction coordination.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
