import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import { LenisProvider } from "@/components/ui/LenisProvider";
import "./globals.css";

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mental Health Matters | RCI-Licensed Clinical Psychologists, Gurugram & Online",
  description:
    "Compassionate, RCI-licensed psychological care with Dr. Mansi Sharma in Gurugram and online. Individual therapy, child & adolescent care, assessments, and family counseling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable}`}>
      <body className="antialiased selection:bg-[#4C6455] selection:text-white">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
