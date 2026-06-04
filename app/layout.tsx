/* eslint-disable @next/next/no-css-tags */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ecotrek Karakol",
  description:
    "Trekking tours and gear rental in Karakol, recreated in Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/cloned-assets/index-CUNar7Dd.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
