import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AIChatBot } from "@/components/AIChatBot";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DirectNest | Premium Real Estate Platform",
  description: "DirectNest is a premium, AI-powered real estate web application connecting tenants/buyers directly with property owners, completely eliminating brokers.",
  authors: [{ name: "Ritik Kumar" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <div className="flex min-h-screen flex-col relative">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <AIChatBot />
            </div>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
