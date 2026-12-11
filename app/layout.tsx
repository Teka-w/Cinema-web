import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/Header/ThemeProvider";
import { Header } from "@/components/Header/CinemaHeader";
import { CinemaFooter } from "@/components/Footer/CinemaFooter";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Box Office - Make it a movie night",
    template: "%s | Box Office",
  },
  description: "The big screen. Your perfect seat. Discover movies and reserve your next cinema experience.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <CinemaFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
