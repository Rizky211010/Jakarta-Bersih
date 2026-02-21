import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NotificationSystem from "@/components/common/NotificationSystem";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: 'Jakarta Bersih - Sistem Manajemen Sampah Terintegrasi',
  description: 'Platform teknologi untuk pengelolaan sampah Jakarta yang berkelanjutan dan terintegrasi. Menuju Jakarta bersih dan ramah lingkungan.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-gray-50`}>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <NotificationSystem />
          <Toaster 
            position="top-center" 
            richColors 
            closeButton
            duration={4000}
          />
          <main className="flex-grow pt-16">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
