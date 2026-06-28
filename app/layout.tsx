import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parking Nearby Demo",
  description: "Find parking spots near your location",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
