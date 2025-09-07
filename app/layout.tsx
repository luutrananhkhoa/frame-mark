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
  title: "FrameMark - Bookmark Any Image in Seconds",
  description: "Upload an image, click anywhere to drop a bookmark, add labels, colors, and export your notes. Perfect for design reviews, feedback, and collaborative annotations.",
  keywords: ["image annotation", "bookmarks", "design feedback", "collaboration", "visual notes"],
  authors: [{ name: "FrameMark" }],
  openGraph: {
    title: "FrameMark - Bookmark Any Image in Seconds",
    description: "The fastest way to add bookmarks and annotations to any image. Privacy-first, collaborative, and built for modern workflows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
