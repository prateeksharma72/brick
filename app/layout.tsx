import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://legacykiln.example"),
  title: "Legacy Kiln | Premium Brick Manufacturing From Earth to Legacy",
  description:
    "Experience a premium cinematic brick manufacturing story, from selected earth and precision moulding to kiln-fired strength, quality testing, delivery, and legacy.",
  keywords: [
    "premium bricks",
    "brick kiln",
    "terracotta brick manufacturing",
    "sustainable bricks",
    "construction materials"
  ],
  openGraph: {
    title: "Legacy Kiln | From Earth to Legacy",
    description:
      "A luxury industrial scroll story about craftsmanship, precision, fire, strength, and premium brick manufacturing.",
    type: "website",
    images: ["/frames/frame_0128.webp"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Legacy Kiln | Premium Brick Manufacturing",
    description: "A cinematic scroll documentary from earth to fired brick to lasting architecture.",
    images: ["/frames/frame_0128.webp"]
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
