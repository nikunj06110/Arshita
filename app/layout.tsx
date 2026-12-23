import type { Metadata } from "next";
import { Playfair } from "next/font/google";
import { LenisProvider } from "@/components/ui/LenisProvider";
import { SiteHeader } from "@/components/sections/SiteHeader";
import "./globals.css";

const playfair = Playfair({
  variable: "--font-playfair",
  subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
  title: "Mental Health Matters | RCI-Licensed Psychologists, Gurugram & Online",
  description:
    "Compassionate, RCI-licensed psychological care with Dr. Mansi Sharma in Gurugram and online. Individual therapy, child & adolescent care, assessments, and family counseling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable}`}>
      <body className="antialiased selection:bg-[#4C6455] selection:text-white">
        <LenisProvider>
          <SiteHeader />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
