import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami | PT Bumi Unggas Nusantara",
  description: "Profil perusahaan, visi, misi, dan komitmen PT Bumi Unggas Nusantara dalam membangun ketahanan pangan nasional.",
};

export default function TentangPage() {
  return (
    <div className="pb-24">
      {/* Header Halaman */}
      <section className="pt-32 pb-16 bg-brand-dark text-white px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight mb-6 animate-fade-in-up">
            Tentang Perusahaan
          </h1>
          <p className="text-lg text-emerald-100 max-w-2xl mx-auto animate-fade-in-up animate-delay-100">
            Dedikasi kami untuk industri peternakan unggas Indonesia dengan standar kualitas dan biosecurity kelas dunia.
          </p>
        </div>
      </section>

      {/* Konten Visi Misi */}
      <section className="pt-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-brand-dark mb-4">Visi Kami</h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                Menjadi perusahaan peternakan terintegrasi nomor satu di Indonesia yang mendistribusikan protein berkualitas secara berkelanjutan dan inovatif.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-brand-dark mb-4">Misi Kami</h2>
              <ul className="space-y-4 text-slate-600">
                <li className="flex gap-3">
                  <span className="text-brand-light font-bold">01.</span>
                  Menerapkan teknologi closed-house modern untuk efisiensi produksi.
                </li>
                <li className="flex gap-3">
                  <span className="text-brand-light font-bold">02.</span>
                  Membangun kemitraan strategis yang menyejahterakan peternak lokal.
                </li>
                <li className="flex gap-3">
                  <span className="text-brand-light font-bold">03.</span>
                  Menjaga standar biosecurity tertinggi untuk kualitas kesehatan unggas.
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Nilai Perusahaan</h3>
            <div className="grid gap-6">
              {[
                { title: "Integritas", desc: "Transparansi penuh kepada mitra dan konsumen." },
                { title: "Kualitas", desc: "Kontrol mutu ketat dari hulu ke hilir." },
                { title: "Inovasi", desc: "Adaptasi teknologi terbaru di industri peternakan." }
              ].map((item, i) => (
                <div key={i} className="border-b border-slate-100 pb-4 last:border-0">
                  <h4 className="font-bold text-brand-dark text-lg">{item.title}</h4>
                  <p className="text-slate-500 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}