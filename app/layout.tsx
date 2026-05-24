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
  title: "Mohamed Elsantawy | Production Section Head",
  description: "Portfolio of Mohamed Elsantawy, Production Section Head in the Cement Industry.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-50 w-full border-b border-color bg-background/80 backdrop-blur-md">
          <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-6">
            <a href="#" className="font-bold text-xl tracking-tighter">
              M. <span className="text-primary">Elsantawy</span>
            </a>
            <nav className="hidden md:flex gap-6 text-sm font-medium">
              <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
              <a href="#education" className="hover:text-primary transition-colors">Education</a>
              <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            </nav>
            <a href="/Production_Section_Head.pdf" download className="md:hidden text-primary font-semibold text-sm">
              CV
            </a>
          </div>
        </header>
        <main className="flex-1">
          {children}
        </main>
        <footer className="border-t border-color py-8 mt-auto">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Mohamed Elsantawy. All rights reserved.</p>
            <p>Production Section Head</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
