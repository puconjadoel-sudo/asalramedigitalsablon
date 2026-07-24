import Image from 'next/image';

export default function Home() {
  // 1. DATA LAYANAN KAMI
  const services = [
    {
      title: 'Sablon DTF / Digital',
      desc: 'Hasil cetak detail tinggi, warna tajam, dan tahan lama tanpa batasan warna.',
    },
    {
      title: 'Sablon Manual (Screen Printing)',
      desc: 'Cocok untuk pemesanan jumlah besar (massal) dengan berbagai pilihan teknik tinta.',
    },
    {
      title: 'Konveksi & Custom Cut-Sew',
      desc: 'Pembuatan kaos dari nol dengan pola raglan, variasi kerah, hingga spesifikasi bahan khusus.',
    },
    {
      title: 'Desain & Separasi Warna',
      desc: 'Bantuan olah desain vektor, olah raster, dan penyesuaian tata letak siap cetak.',
    },
  ];

  // 2. DATA GALERI PRODUK (Ubah nama file/judul sesuai kebutuhanmu)
  const products = [
    { image: '/1.jpeg', title: 'Kaos Custom DTF', category: 'Digital Print' },
    { image: '/2.jpeg', title: 'Jersey Pola Raglan', category: 'Konveksi' },
    { image: '/3.jpeg', title: 'Sablon Plastisol', category: 'Manual Print' },
    { image: '/4.jpeg', title: 'Polo Shirt Custom', category: 'Bordir & Sablon' },
  ];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between selection:bg-emerald-500 selection:text-black">
      {/* NAVBAR */}
      <header className="w-full border-b border-zinc-800 bg-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image 
              src="/png-S.png" 
              alt="Logo Small" 
              width={120} 
              height={40} 
              className="object-contain"
            />
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
            <a href="#layanan" className="hover:text-white transition-colors">Layanan</a>
            <a href="#produk" className="hover:text-white transition-colors">Produk</a>
            <a href="#kontak" className="hover:text-white transition-colors">Kontak</a>
          </nav>
          <a 
            href="https://wa.me/6281234567890?text=Halo%20Admin,%20saya%20mau%20order" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-lg transition-all"
          >
            Order
          </a>
        </div>
      </header>

      {/* HERO SECTION (LOGO & WA) */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center max-w-5xl mx-auto w-full">
        <Image 
          src="/png-S.png" 
          alt="Raster ID Asalrame Logo" 
          width={450} 
          height={450} 
          priority
          className="w-auto h-auto max-w-[320px] sm:max-w-[450px]"
        />

        <p className="mt-4 text-gray-400 text-base sm:text-lg max-w-xl">
          Solusi lengkap cetak, konveksi, dan sablon kaos custom berkualitas tinggi.
        </p>

        {/* TOMBOL WA */}
        <div id="kontak" className="mt-8">
          <a 
            href="https://wa.me/6281234567890?text=Halo%20Admin,%20saya%20mau%20tanya%20tentang%20sablon%20kaos" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-lg rounded-full shadow-lg shadow-emerald-900/30 transition-all duration-300 transform hover:scale-105"
          >
            <span>Hubungi via WhatsApp</span>
          </a>
        </div>

        {/* SECTION LAYANAN KAMI */}
        <section id="layanan" className="mt-20 w-full text-left">
          <h2 className="text-2xl font-bold text-white text-center mb-8 border-b border-zinc-800 pb-4">
            Layanan Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((item, index) => (
              <div 
                key={index} 
                className="p-6 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 transition-all"
              >
                <h3 className="text-lg font-bold text-emerald-400 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION GALERI PRODUK */}
        <section id="produk" className="mt-20 w-full text-left">
          <h2 className="text-2xl font-bold text-white text-center mb-8 border-b border-zinc-800 pb-4">
            Hasil Produk Kami
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((item, index) => (
              <div 
                key={index} 
                className="group relative rounded-xl bg-zinc-900 border border-zinc-800 overflow-hidden hover:border-emerald-500/50 transition-all duration-300"
              >
                <div className="relative w-full h-64 overflow-hidden bg-zinc-800">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 bg-zinc-900">
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="w-full border-t border-zinc-800 bg-zinc-950 py-8 px-6 mt-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} RASTER.ID ASALRAME. All rights reserved.</p>
          <p className="text-xs">Custom T-Shirt Solutions</p>
        </div>
      </footer>
    </div>
  );
}