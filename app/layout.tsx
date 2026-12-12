import type { Metadata, Viewport } from "next";
import "@fontsource/prompt/600.css";
import "@fontsource/prompt/800.css";
import "@fontsource/sarabun/400.css";
import "@fontsource/sarabun/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Malee Coco 100% Coconut Water | Student product page",
  description: "Why we recommend Malee Coco 100% coconut water. A KMITL student project, not an official Malee site.",
};

export const viewport: Viewport = { themeColor: "#0b2a21", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
