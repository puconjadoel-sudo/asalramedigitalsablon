'use client';

import { motion } from 'framer-motion';
import { Shirt, Layers, Sparkles, ShieldCheck, Printer, Flame } from 'lucide-react';

const services = [
  {
    icon: <Printer className="w-8 h-8 text-amber-400" />,
    title: 'Sablon DTF High-Res',
    description: 'Transfer cetak film presisi tinggi dengan detail tajam, warna cerah, dan elastisitas sempurna tanpa pecah.',
    badge: 'Populer',
  },
  {
    icon: <Shirt className="w-8 h-8 text-cyan-400" />,
    title: 'Sublimasi Jersey Premium',
    description: 'Cetak sublimasi full-print untuk jersey olahraga, esport, dan komunitas dengan bahan wicking berkualitas.',
    badge: 'Best Value',
  },
  {
    icon: <Layers className="w-8 h-8 text-purple-400" />,
    title: 'Sablon Manual Rubber / Plastisol',
    description: 'Pilihan klasik untuk produksi partai besar dengan hasil cetak tebal, tahan lama, dan efek tekstur eksklusif.',
    badge: 'Grosir',
  },
  {
    icon: <Flame className="w-8 h-8 text-amber-400" />,
    title: 'Custom Merch & Merchandise',
    description: 'Cetak topi, hoodie, totebag, hingga apron untuk kebutuhan event, promosi bisnis, atau brand lokal.',
    badge: 'Custom',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-cyan-400" />,
    title: 'Bahan Kaos Cotton Combed',
    description: 'Pilihan kain Combed 24s & 30s premium standar distro yang adem, menyerap keringat, dan tidak menyusut.',
    badge: 'Material',
  },
  {
    icon: <Sparkles className="w-8 h-8 text-purple-400" />,
    title: 'Jasa Desain & Vectorizing',
    description: 'Bantuan tracing gambar pecah menjadi file vector high-res siap cetak agar hasil akhir tidak blur.',
    badge: 'Gratis Fix',
  },
];

export default function Services() {
  return (
    <section id="layanan" className="py-24 bg-black relative overflow-hidden">
      {/* Background Accent Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest text-cyan-400 uppercase bg-cyan-950/50 border border-cyan-800/50 px-3 py-1 rounded-full"
          >
            Layanan Utama
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight"
          >
            Solusi Cetak Apparel Lengkap
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 mt-4 text-base sm:text-lg"
          >
            Kami menyediakan berbagai metode sablon dan pembuatan produk kustom sesuai kebutuhan brand, komunitas, atau bisnis kamu.
          </motion.p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/10"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-xl bg-zinc-800/80 border border-zinc-700/50 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">
                  {service.badge}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}