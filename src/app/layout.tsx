import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Parv Kasliwal",
  description:
    "Documenting my journey towards my dreams — building, learning, and sharing lessons along the way.",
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
      <body className="font-sans">{children}</body>
    </html>
  );
}
