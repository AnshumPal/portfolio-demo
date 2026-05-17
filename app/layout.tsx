import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anshum Pal — Frontend Developer",
  description:
    "Frontend developer portfolio showcasing projects built with React, Next.js, TypeScript, and modern web technologies.",
  keywords: ["frontend developer", "React", "Next.js", "TypeScript", "portfolio"],
  authors: [{ name: "Anshum Pal" }],
  openGraph: {
    title: "Anshum Pal — Frontend Developer",
    description: "Projects built with React, Next.js, and modern web tech.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
