// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar"; // Navbar'ı import et

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bizim Tayfa | Dijital Evren",
  description: "5 kafadarın efsane anıları",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark"> 
      <body className={inter.className}>
        <Navbar /> {/* Menüyü buraya koyduk */}
        {children}
      </body>
    </html>
  );
}