import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Pawan Photography | Weddings, Pre-Weddings & Events",
  description: "Wedding, pre-wedding and event photography in Delhi with coverage available across India.",
  openGraph: {
    title: "Pawan Photography | Weddings, Pre-Weddings & Events",
    description: "Wedding, pre-wedding and event photography in Delhi with coverage available across India.",
    type: "website",
    images: [{ url: "/images/bride-shadow.jpg", width: 1200, height: 1599, alt: "Pawan Photography wedding portrait" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
