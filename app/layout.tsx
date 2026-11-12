import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { GlobalChrome } from "@/components/global-chrome";
import { intern } from "./fonts";
import { Providers } from "./providers";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "mihai crisan",
  description: "software engineer, cluj-napoca",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${intern.variable} ${geistMono.variable} motion-safe:scroll-smooth`}
      data-scroll-behavior="smooth"
      lang="en"
      suppressHydrationWarning
    >
      <body className="min-h-svh bg-background text-foreground antialiased">
        <Providers>
          <main className="relative z-10 min-h-svh">{children}</main>
          <GlobalChrome />
        </Providers>
      </body>
    </html>
  );
}
