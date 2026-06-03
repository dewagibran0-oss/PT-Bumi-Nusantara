import Image from "next/image";
import Link from "next/link";

// Komponen Icon Statis (Zero-lag, 0 network request)
const CheckIcon = () => (
  <svg className="w-5 h-5 text-brand-light mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export default function Home() {
  return (
    <>
      {/* 1. HERO SECTION (LCP Dioptimalkan) */}
      <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 px-6 overflow-hidden">
        {/* Dekorasi Background Halus */}
        <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-brand-light/10 rounded-full blur-3xl opacity-50 translate-x-1/3 -translate-y-1/4"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-8 animate-fade-in-up">
              <span className="flex h-2 w-2 rounded-full bg-brand-light animate-pulse"></span>
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">Pilihan Nomor 1 Keluarga Indonesia</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.05] tracking-tight mb-6 animate-fade-in-up animate-delay-100">
              Kualitas Unggas <span className="text-brand-dark">Premium</span> untuk Negeri.
            </h1>
            
            <p className="text-lg text-slate-600 mb-10 leading-relaxed animate-fade-in-up animate-delay-200">
              PT Bumi Unggas Nusantara adalah pelopor peternakan modern dengan standar biosecurity ketat. Kami memastikan ketersediaan protein berkualitas untuk seluruh pelosok Indonesia.
            </p>
            
            <div className="flex flex-wrap gap-4 animate-fade-in-up animate-delay-300">
              <Link href="/layanan" className="px-8 py-4 bg-brand-dark text-white rounded-full font-bold shadow-xl shadow-brand-dark/20 hover:shadow-brand-dark/40 hover:-translate-y-1 transition-all">
                Jelajahi Layanan
              </Link>
              <Link href="/kontak" className="px-8 py-4 bg-white text-slate-800 border border-slate-200 rounded-full font-bold hover:bg-slate-50 transition-all">
                Mulai Kemitraan
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full rounded-[2.5rem] overflow-hidden shadow-2xl animate-fade-in-up animate-delay-200 bg-slate-200 group">
            <Image 
  src="/images/hero-modern-farm.avif" 
  alt="Fasilitas Peternakan Modern PT Bumi Unggas Nusantara"
  fill
  priority={true} // <-- Ubah menjadi eksplisit true seperti ini
  className="object-cover transition-transform duration-700 group-hover:scale-105"
  sizes="(max-width: 1024px) 100vw, 50vw"
/>
            {/* Overlay Gradient untuk Estetika */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* 2. STATISTIK (Membangun Kepercayaan) */}
      <section className="py-12 bg-brand-dark text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-white/10 text-center">
            {[
              { val: "2.500+", label: "Mitra Peternak" },
              { val: "150T", label: "Produksi Harian" },
              { val: "48", label: "Titik Distribusi" },
              { val: "100%", label: "Biosecurity Standar" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="text-4xl lg:text-5xl font-extrabold text-brand-light tracking-tight">{stat.val}</span>
                <span className="text-sm lg:text-base font-medium text-emerald-100/80 uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TENTANG KAMI (Snippet Pendek) */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square w-full rounded-[3rem] overflow-hidden bg-slate-100 shadow-inner">
            {/* Ganti dengan gambar fasilitas/tim Anda */}
            <Image 
              src="/images/hero-modern-farm.avif" 
              alt="Tim Profesional Bumi Unggas Nusantara"
              fill
              className="object-cover opacity-90"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          
          <div className="space-y-8">
            <div>
              <h2 className="text-brand-light font-bold tracking-widest uppercase text-sm mb-3">Tentang Kami</h2>
              <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
                Inovasi Pangan <br/>Berbasis Teknologi.
              </h3>
            </div>
            <p className="text-slate-600 text-lg leading-relaxed">
              Didirikan dengan visi untuk memajukan industri peternakan nasional, kami mengintegrasikan sistem <strong>Closed-House modern</strong> dengan manajemen rantai pasok cerdas. Tujuan kami bukan sekadar berbisnis, tetapi memastikan setiap keluarga Indonesia mendapatkan asupan protein terbaik, segar, dan aman.
            </p>
            
            <ul className="space-y-4">
              {[
                "Kualitas genetik unggas terbaik (Grade A).",
                "Manajemen limbah yang ramah lingkungan.",
                "Sertifikasi Halal & NKV terjamin."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Link href="/tentang" className="inline-flex items-center gap-2 font-bold text-brand-dark hover:text-brand-light transition-colors group">
                Baca Selengkapnya
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LAYANAN & EKOSISTEM (Bento Grid Style) */}
      <section className="py-24 px-6 bg-brand-neutral">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-brand-light font-bold tracking-widest uppercase text-sm mb-3">Layanan Kami</h2>
            <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">Ekosistem Terintegrasi</h3>
            <p className="text-slate-600 text-lg">Dari bibit hingga distribusi akhir, kami mengontrol setiap tahapan untuk menjamin efisiensi dan kualitas tertinggi tanpa kompromi.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Closed-House Farm",
                desc: "Fasilitas kandang tertutup yang mengeliminasi faktor cuaca dan penyakit eksternal, memaksimalkan potensi genetik unggas.",
                icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              },
              {
                title: "Distribusi Rantai Dingin",
                desc: "Jaringan logistik dengan suhu terkontrol (cold storage) memastikan daging unggas sampai di pasar dalam kondisi segar maksimal.",
                icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              },
              {
                title: "Kemitraan Peternak",
                desc: "Program bimbingan dan suplai terpusat bagi peternak rakyat untuk mencapai standar kualitas operasional korporasi internasional.",
                icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              }
            ].map((service, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-lg shadow-slate-200/40 border border-slate-100 hover:border-brand-light hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-14 h-14 bg-brand-neutral rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-light group-hover:text-white text-brand-dark transition-colors">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={service.icon} />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/layanan" className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-full font-bold text-slate-700 hover:bg-slate-50 transition-all">
              Lihat Semua Layanan
            </Link>
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION (Desain Premium Rounded) */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden shadow-2xl">
          {/* Efek Cahaya Dekoratif */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-light/20 via-transparent to-transparent opacity-60"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight">Siap Memajukan Industri Pangan Bersama Kami?</h2>
            <p className="text-slate-400 text-lg mb-10">
              Bergabunglah sebagai mitra strategis kami. Dapatkan dukungan teknologi, suplai yang konsisten, dan bimbingan langsung dari ahli peternakan terbaik.
            </p>
            <Link href="/kontak" className="inline-block px-10 py-5 bg-brand-light text-white text-lg font-bold rounded-full hover:bg-emerald-500 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-light/20">
              Hubungi Tim Eksekutif Kami
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}