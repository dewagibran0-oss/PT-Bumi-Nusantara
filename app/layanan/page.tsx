import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Layanan & Solusi | PT Bumi Unggas Nusantara",
  description: "Ekosistem terintegrasi dari produksi unggas, distribusi nasional, hingga kemitraan peternak rakyat.",
};

export default function LayananPage() {
  const services = [
    {
      title: "Produksi Unggas Modern",
      desc: "Fasilitas closed-house dengan kontrol iklim otomatis untuk performa genetik maksimal."
    },
    {
      title: "Distribusi Rantai Dingin",
      desc: "Armada berpendingin (cold storage truck) yang memastikan kualitas daging tidak menurun hingga ke tangan konsumen."
    },
    {
      title: "Kemitraan Peternak",
      desc: "Program pendampingan komprehensif mulai dari penyediaan bibit, pakan, obat-obatan, hingga jaminan pembelian panen."
    },
    {
      title: "Supply Chain & Logistik",
      desc: "Manajemen rantai pasok terintegrasi untuk menjamin ketersediaan produk di seluruh titik distribusi nasional."
    },
    {
      title: "Konsultasi Veteriner",
      desc: "Layanan ahli kesehatan hewan untuk memonitor, mencegah, dan menangani penyakit pada unggas."
    },
    {
      title: "Penyediaan DOC & Pakan",
      desc: "Distribusi Day Old Chick (DOC) bersertifikat dan pakan bernutrisi tinggi formulasi khusus."
    }
  ];

  return (
    <div className="pb-24">
      <section className="pt-32 pb-16 bg-brand-neutral px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-extrabold text-brand-dark tracking-tight mb-6 animate-fade-in-up">
            Layanan & Solusi Terpadu
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto animate-fade-in-up animate-delay-100">
            Infrastruktur peternakan dari hulu ke hilir yang dirancang untuk efisiensi tinggi, keamanan pangan, dan kualitas premium.
          </p>
        </div>
      </section>

      <section className="pt-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div 
              key={i} 
              className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-brand-light hover:shadow-xl hover:shadow-brand-light/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-brand-neutral rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-light/20 transition-colors">
                <div className="w-4 h-4 bg-brand-light rounded-sm rotate-45"></div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-dark">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}