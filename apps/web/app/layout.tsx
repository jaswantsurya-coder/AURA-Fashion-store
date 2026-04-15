import "./globals.css";
import { ReactNode } from "react";
import Header from "../components/Header";
import Providers from "./providers";

export const metadata = {
  title: "AURA",
  description: "Curated artifacts for the modern architectural home."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-tactile-cream text-tactile-text antialiased font-sans flex flex-col min-h-screen">
        <Providers>
          <Header />
          <main className="flex-grow">{children}</main>
          
          <footer className="w-full bg-tactile-cream mt-auto border-t border-gray-200 py-12 text-xs text-tactile-subtext">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <span className="font-bold text-tactile-text text-sm tracking-wider uppercase mb-4 block">AURA</span>
                <p className="mt-2 text-[10px] leading-relaxed">Curating objects for the modern architectural home. Sustainably crafted and ethically sourced.</p>
              </div>
              <div className="flex flex-col gap-2">
                <a href="#" className="hover:text-tactile-text border-b border-transparent hover:border-tactile-text max-w-max pb-0.5">PROVENANCE</a>
                <a href="#" className="hover:text-tactile-text border-b border-transparent hover:border-tactile-text max-w-max pb-0.5">TERMS</a>
              </div>
              <div className="flex flex-col gap-2">
                <a href="#" className="hover:text-tactile-text border-b border-transparent hover:border-tactile-text max-w-max pb-0.5">SHIPPING</a>
              </div>
              <div className="flex flex-col justify-between h-full">
                <div className="flex gap-4">
                  <a href="#" className="hover:text-tactile-text border-b border-transparent hover:border-tactile-text pb-0.5">PRIVACY</a>
                  <a href="#" className="hover:text-tactile-text border-b border-transparent hover:border-tactile-text pb-0.5">CONTACT</a>
                </div>
                <div className="mt-auto pt-4 text-[9px] uppercase">
                  © 2024 AURA. SUSTAINABLY CRAFTED.
                </div>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
