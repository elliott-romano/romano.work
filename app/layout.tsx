import type { Metadata, Viewport } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elliott Romano | Designer",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/Union-Regular.otf" as="font" type="font/otf" crossOrigin="" />
      </head>
      <body>
        <SmoothScroll />
        {children}
        {/* Blurred strip behind the fixed nav */}
        <div className="progressive-blur">
          <div className="blur-layer blur-1" />
          <div className="blur-layer blur-2" />
          <div className="blur-layer blur-3" />
          <div className="blur-layer blur-4" />
        </div>
      </body>
    </html>
  );
}
