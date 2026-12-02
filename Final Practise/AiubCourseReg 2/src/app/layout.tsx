import "./globals.css";
import type { ReactNode } from "react";

export const metadata = { title: "AIUB Course Registration", icons: { icon: "/registration.svg" } };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
