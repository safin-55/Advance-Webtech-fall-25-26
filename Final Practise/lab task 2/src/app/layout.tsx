import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIUB Transport Pass",
  description: "Apply for an AIUB monthly transport pass",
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