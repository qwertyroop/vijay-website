import type { Metadata } from "next";
import Script from "next/script";

import { KIT_FORM_UID, KIT_SCRIPT_SRC } from "@/lib/kit";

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
        <link rel="preconnect" href="https://parvkasliwal.kit.com" />
        <link rel="preconnect" href="https://app.kit.com" />
      </head>
      <body className="font-sans">
        {children}
        <Script
          id="kit-form-script"
          src={KIT_SCRIPT_SRC}
          data-uid={KIT_FORM_UID}
          strategy="afterInteractive"
          async
        />
      </body>
    </html>
  );
}
