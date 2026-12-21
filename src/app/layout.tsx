import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Md. Farhan Ishraq — ECE Student, Builder & Student Leader",
  description:
    "Modern portfolio of Md. Farhan Ishraq (Galib), Electrical & Computer Engineering student at RUET, Campus Ambassador, Student Leader, and MERN / Next.js Web Developer.",
  keywords: [
    "Md. Farhan Ishraq",
    "Farhan Ishraq",
    "RUET",
    "ECE",
    "Portfolio",
    "Next.js",
    "React",
    "MERN Stack",
    "Bangladesh",
  ],
  authors: [{ name: "Md. Farhan Ishraq" }],
  openGraph: {
    title: "Md. Farhan Ishraq — Portfolio",
    description:
      "Electrical & Computer Engineering Student at RUET · Student Leader · Next.js & MERN Builder.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050914",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-[#050914] text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
