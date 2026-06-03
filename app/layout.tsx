import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Optimasi Font
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

// Optimasi Mobile Viewport & Theme Color (Untuk browser mobile)
export const viewport: Viewport = {
  themeColor: "#14532D", // Warna Hijau Tua brand Anda
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// Optimasi SEO Ekstrem (Meta Title, Description, & Open Graph)
export const metadata: Metadata = {
  title: "PT Bumi Unggas Nusantara | Kemitraan Peternakan Modern",
  description: "Menyediakan produk unggas berkualitas tinggi dengan standar peternakan modern dan biosecurity ketat untuk ketahanan pangan nasional.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "PT Bumi Unggas Nusantara",
    description: "Pelopor ekosistem peternakan modern di Indonesia.",
    url: "https://bumiunggasnusantara.co.id",
    siteName: "Bumi Unggas Nusantara",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable} scroll-smooth`}>
      {/* 
        Tambahkan class `font-body` di body agar font Inter teraplikasi secara global 
      */}
      <body className="font-body antialiased text-slate-800 bg-brand-neutral selection:bg-brand-light selection:text-white pt-20 flex flex-col min-h-screen">
        
        {/* Tombol Aksesibilitas: Hanya muncul jika pengguna menekan tombol TAB di keyboard */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:p-4 focus:bg-brand-dark focus:text-white focus:z-[100] focus:rounded-lg focus:shadow-xl"
        >
          Lompat ke konten utama
        </a>

        <Navbar />
        
        {/* ID 'main-content' wajib ada agar tombol aksesibilitas di atas berfungsi */}
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  );
}