'use client';

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-cyan-500/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-amber-500/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Badge Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800 text-amber-400 text-xs sm:text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Jasa Sablon Digital DTF & Apparel Premium</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto"
        >
          Di <span className="text-amber-400">Asalrame Digital Sablon</span>, Cetak Desain Impianmu Jadi Kaos & Jersey dengan{' '}
          <span className="bg-gradient-to-r from-amber-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Kualitas Kelas Dunia
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          Solusi sablon kaos, jersey, dan merchandise custom tanpa minimal order. Hasil cetak presisi, warna tajam, dan tahan lama.
        </motion.p>

        {/* Call To Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#kontak"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-amber-400 text-black font-bold text-base hover:bg-amber-300 transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20 group"
          >
            <span>Mulai Buat Pesanan</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#portofolio"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 font-semibold text-base hover:bg-zinc-800 hover:text-white transition-all flex items-center justify-center"
          >
            Lihat Hasil Portofolio
          </a>
        </motion.div>

        {/* Value Features Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-zinc-800/60 max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 text-zinc-300">
            <Zap className="w-5 h-5 text-cyan-400" />
            <span className="text-sm font-medium">Proses Cepat & Tepat Waktu</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-zinc-300">
            <ShieldCheck className="w-5 h-5 text-purple-400" />
            <span className="text-sm font-medium">Garansi Hasil Cetak</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-zinc-300">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-medium">Tanpa Minimum Order</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}