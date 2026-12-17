import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { RouteTransition } from "./route-transition";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const editorial = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-editorial" });

export const metadata: Metadata = {
  title: { default: "TechPulse — technology, considered", template: "%s | TechPulse" },
  description: "A considered edit of the technology that moves you. Discover exceptional devices, thoughtfully selected.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${editorial.variable}`}><RouteTransition>{children}</RouteTransition></body></html>;
}
