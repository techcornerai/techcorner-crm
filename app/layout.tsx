import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechCorner CRM",
  description: "Minimal CRM for event services businesses",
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
