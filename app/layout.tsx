import type { Metadata } from "next";
// TEMPORARY: Using Fraunces as a placeholder for GT Sectra/Canela pending license decision
import { Fraunces } from "next/font/google";
// TEMPORARY: Using Inter as a placeholder for Neue Montreal pending license decision
import { Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Preloader } from "@/components/motion/Preloader";

const serifFont = Fraunces({ 
  subsets: ["latin"], 
  variable: "--font-serif",
  display: "swap"
});

const sansFont = Inter({ 
  subsets: ["latin"], 
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Tirthraj Sinh Zala",
  description: "Visual Archaeology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${serifFont.variable} ${sansFont.variable} font-sans bg-background text-foreground antialiased flex flex-col min-h-screen`}>
        <Nav />
        <SmoothScroll>
          <main className="flex-grow">
            <Preloader>
              {children}
            </Preloader>
          </main>
        </SmoothScroll>
        <Footer />
        <CustomCursor />
      </body>
    </html>
  );
}
