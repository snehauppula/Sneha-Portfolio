import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { NeuralNavigator } from "@/components/ui/neural-navigator";
import { HeroBackground } from "@/components/hero/hero-background-loader";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sneha Uppula | AI · Software · Data",
  description:
    "Portfolio of Sneha Uppula — software developer working across AI, products, and data. B.Tech CSE (AI & ML) at SNIST, Hyderabad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${syne.variable} ${inter.variable} ${mono.variable} antialiased font-inter`}
      >
        <TooltipProvider delayDuration={180}>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <LoadingScreen />
          <BrandLogo />
          <HeroBackground />
          <div className="noise" />
          <CustomCursor />
          <SmoothScroll>
            <NeuralNavigator />
            <main
              id="main-content"
              className="relative min-h-screen pb-[5.75rem] md:pb-[6.25rem] lg:pb-0"
              tabIndex={-1}
            >
              {children}
            </main>
          </SmoothScroll>
          <Toaster />
        </TooltipProvider>
      </body>
    </html>
  );
}
