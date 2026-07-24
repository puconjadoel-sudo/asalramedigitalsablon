'use client';

import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Calendar, User } from 'lucide-react';

const articles = [
  {
    id: 1,
    title: 'Panduan Memilih Jenis Sablon: DTF vs Plastisol Manual, Mana yang Terbaik?',
    excerpt: 'Bingung pilih jenis sablon untuk brand kamu? Ketahui kelebihan, daya tahan, dan perbandingan biaya antara DTF dan Plastisol.',
    date: '20 Juli 2026',
    author: 'Admin Asalrame',
    category: 'Edukasi Sablon',
    readTime: '4 min baca',
  },
  {
    id: 2,
    title: '5 Cara Merawat Kaos Sablon DTF Agar Warna Tetap Tajam & Tidak Pecah',
    excerpt: 'Tips mudah mencuci, menjemur, dan menyetrika pakaian sablon digital supaya awet tahan lama hingga bertahun-tahun.',
    date: '15 Juli 2026',
    author: 'Tim Teknis',
    category: 'Tips & Perawatan',
    readTime: '3 min baca',
  },
  {
    id: 3,
    title: 'Perbedaan Bahan Kain Cotton Combed 24s vs 30s untuk Kaos Distro',
    excerpt: 'Mengenal ketebalan kain, tingkat keademan, dan karakter Cotton Combed agar tidak salah pilih bahan untuk jersey/kaos komunitas.',
    date: '10 Juli 2026',
    author: 'Admin Asalrame',
    category: 'Bahan Apparel',
    readTime: '5 min baca',
  },
];

export default function Articles() {
  return (
    <section id="artikel" className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest text-purple-400 uppercase bg-purple-950/50 border border-purple-800/50 px-3 py-1 rounded-full"
          >
            Wawasan & Tips
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight"
          >
            Artikel & Edukasi Sablon
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 mt-4 text-base sm:text-lg"
          >
            Informasi seputar dunia percetakan apparel, material bahan, dan tips merawat pakaian cetak kustom.
          </motion.p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col justify-between rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-4">
                  <span className="font-semibold text-purple-400 bg-purple-950/80 px-2.5 py-1 rounded-md border border-purple-800/40">
                    {item.category}
                  </span>
                  <span>{item.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors leading-snug mb-3">
                  {item.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {item.excerpt}
                </p>
              </div>

              {/* Author & Date Footer */}
              <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{item.author}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{item.date}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}