import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Bhuveda Green Tech | Environmental & Geoscience Consultancy",
  description: "Bhuveda Green Tech Pvt. Ltd. specializes in Water Management, Sustainability, GIS, Hydrogeology, and Disaster Management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen pt-0">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

