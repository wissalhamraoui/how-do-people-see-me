import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "How Do People See Me? 🔮 Personality Quiz",
  description:
    "Discover how people perceive you! Take this fun, quick personality quiz and get your shareable result card. Find your vibe, texting style, and hidden traits!",
  keywords: [
    "personality quiz",
    "how people see me",
    "vibe check",
    "shareable quiz",
    "fun quiz",
  ],
  authors: [{ name: "How Do People See Me?" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🔮</text></svg>",
  },
  openGraph: {
    title: "How Do People See Me? 🔮",
    description: "Discover your vibe and share your personality type!",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How Do People See Me? 🔮",
    description: "Discover your vibe and share your personality type!",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
