import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubungi Kami | PT Bumi Unggas Nusantara",
  description: "Mari bangun kemitraan. Hubungi tim representatif PT Bumi Unggas Nusantara.",
};

export default function KontakPage() {
  return (
    <div className="pb-24">
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-extrabold text-brand-dark tracking-tight mb-6 animate-fade-in-up">
            Mulai Kemitraan
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto animate-fade-in-up animate-delay-100">
            Tim profesional kami siap membantu menjawab kebutuhan suplai perusahaan Anda atau membimbing Anda menjadi mitra peternak.
          </p>
        </div>
      </section>

      <section className="px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
          
          {/* Informasi Kontak */}
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Informasi Kontak</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-brand-neutral rounded-full flex items-center justify-center text-brand-dark font-bold">A</div>
                  <div>
                    <h3 className="font-bold text-slate-800">Kantor Pusat</h3>
                    <p className="text-slate-600 mt-1">Gedung Agro Nusantara Lt. 4<br/>Jl. Gatot Subroto No. 123<br/>Jakarta Selatan, 12950</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-brand-neutral rounded-full flex items-center justify-center text-brand-dark font-bold">T</div>
                  <div>
                    <h3 className="font-bold text-slate-800">Telepon & WhatsApp</h3>
                    <p className="text-slate-600 mt-1">(021) 1234-5678<br/>+62 811-0000-0000</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-brand-neutral rounded-full flex items-center justify-center text-brand-dark font-bold">E</div>
                  <div>
                    <h3 className="font-bold text-slate-800">Email Inquiries</h3>
                    <p className="text-slate-600 mt-1">kemitraan@bumiunggasnusantara.co.id</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form UI Statis (Super Ringan) */}
          <div className="bg-brand-neutral p-8 rounded-3xl">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Kirim Pesan</h2>
            <form className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">Nama Lengkap / Perusahaan</label>
                <input type="text" id="name" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition-all" placeholder="Masukkan nama Anda" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                <input type="email" id="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition-all" placeholder="email@perusahaan.com" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2">Pesan & Kebutuhan</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition-all" placeholder="Jelaskan kebutuhan Anda..."></textarea>
              </div>
              <button type="button" className="w-full py-4 bg-brand-dark text-white font-bold rounded-xl hover:bg-emerald-950 transition-all active:scale-[0.98]">
                Kirim Pesan Sekarang
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}