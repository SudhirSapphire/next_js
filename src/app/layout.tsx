import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VmCore | Premium IT Solutions & Digital Transformation",
  description: "VmCore delivers enterprise-grade IT solutions, cloud infrastructure, AI-powered automation, and digital transformation services to accelerate your business growth.",
  keywords: ["IT solutions", "digital transformation", "cloud services", "AI automation", "cybersecurity", "software development"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${plusJakartaSans.variable} font-sans antialiased bg-dark-950 text-white`}>
        {children}
      </body>
    </html>
  );
}
