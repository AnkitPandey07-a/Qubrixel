import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#040d06",
};

export const metadata: Metadata = {
  title: "ShipStack — Deployment Platform",
  description: "Cinematic deployment infrastructure. Submit a repo, watch the build orchestrate, go live.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-black text-black-50 antialiased">
      <head>
        <meta name="color-scheme" content="" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
