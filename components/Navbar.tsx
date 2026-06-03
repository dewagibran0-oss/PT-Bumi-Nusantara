import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="font-extrabold text-2xl tracking-tight text-brand-dark flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-light to-emerald-700 rounded-lg shadow-inner"></div>
          Bumi Unggas
        </Link>
        
        <nav className="hidden md:flex gap-8 text-sm font-bold text-slate-600">
          <Link href="/" className="hover:text-brand-dark transition-colors">Beranda</Link>
          <Link href="/tentang" className="hover:text-brand-dark transition-colors">Tentang Kami</Link>
          <Link href="/layanan" className="hover:text-brand-dark transition-colors">Layanan</Link>
        </nav>

        <Link href="/kontak" className="px-6 py-2.5 bg-brand-dark hover:bg-emerald-950 text-white text-sm font-bold rounded-full shadow-lg transition-all hover:scale-105">
          Hubungi Kami
        </Link>
      </div>
    </header>
  );
}