import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Priyash Pagare | Portfolio — Software Developer & AI Enthusiast",
  description:
    "Portfolio of Priyash Pagare — Information Technology Student, Software Developer, and AI enthusiast based in Nashik, Maharashtra. Explore projects in full-stack development, AI/ML integration, and real-time systems.",
  keywords: [
    "Priyash Pagare",
    "Portfolio",
    "Software Developer",
    "AI",
    "Machine Learning",
    "Full Stack Developer",
    "IT Student",
    "Nashik",
    "React",
    "Next.js",
    "Node.js",
    "DSA",
  ],
  authors: [{ name: "Priyash Pagare" }],
  creator: "Priyash Pagare",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Priyash Pagare | Software Developer & AI Enthusiast",
    description:
      "IT student passionate about software development, artificial intelligence, and solving real-world problems through technology.",
    siteName: "Priyash Pagare — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Priyash Pagare | Software Developer & AI Enthusiast",
    description:
      "IT student passionate about software development, artificial intelligence, and solving real-world problems through technology.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
