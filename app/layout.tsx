import type { Metadata } from "next";
import { Inter_Tight, Geist_Mono } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hasnain Raza — Amazon Wholesale Specialist & E-Commerce Portfolio",
  description:
    "Portfolio of Hasnain Raza, Amazon Wholesale Specialist & E-Commerce Professional since 2015. Brand approval, product hunting, wholesale FBA, account & PPC management.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#070707] text-[#f5f5f0] selection:bg-[#facc15] selection:text-[#070707]">
        {children}
      </body>
    </html>
  );
}
