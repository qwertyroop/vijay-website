import type { Metadata } from "next";

import { SmoothScroll } from "@/components/smooth-scroll";

import "./globals.css";

export const metadata: Metadata = {
  title: "The Goated Editor",
  description: "I'm the editor entrepreneurs vouch for.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark font-sans antialiased">
      <head>
        <link rel="preconnect" href="https://rsms.me" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
      </head>
      <body className="font-sans">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
