'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag } from 'lucide-react';

const categories = ['Semua', 'DTF', 'Jersey', 'Plastisol', 'Bordir Komputer'];

const projects = [
  {
    id: 1,
    title: 'Kaos Graphic Streetwear DTF',
    category: 'DTF',
    image: '/1.jpeg',
    desc: 'Cetak DTF high-resolution warna cerah pada bahan Cotton Combed 24s.',
  },
  {
    id: 2,
    title: 'Jersey Sport Full Printing Sublimasi',
    category: 'Jersey',
    image: '/2.jpeg',
    desc: 'Full-print jersey esport & sepakbola dengan bahan dryfit Milano premium.',
  },
  {
    id: 3,
    title: 'Kaos Sablon Manual Plastisol',
    category: 'Plastisol',
    image: '/3.jpeg',
    desc: 'Sablon manual plastisol tebal bertekstur presisi dengan warna tajam dan tahan lama.',
  },
  {
    id: 4,
    title: 'Polo Shirt Bordir Komputer',
    category: 'Bordir Komputer',
    image: '/4.jpeg',
    desc: 'Bordir komputer presisi tinggi untuk seragam polo shirt, kemeja, dan jaket organisasi.',
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredProjects = activeCategory === 'Semua'
    ? projects
    : projects.filter((item) => item.category === activeCategory);

  return (
    <section id="portofolio" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest text-amber-400 uppercase bg-amber-950/50 border border-amber-800/50 px-3 py-1 rounded-full"
          >
            Galeri Karya
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight"
          >
            Portofolio Cetak Kami
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 mt-4 text-base sm:text-lg"
          >
            Beberapa hasil cetakan nyata yang telah kami kerjakan untuk brand apparel, komunitas, dan klien bisnis.
          </motion.p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-bold'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredProjects.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden hover:border-amber-400/50 transition-colors"
              >
                {/* Image Container */}
                <div className="relative h-64 w-full overflow-hidden bg-zinc-800">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80" />
                  
                  {/* Category Badge */}
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-xs font-semibold bg-black/70 backdrop-blur-md text-amber-400 border border-amber-400/30 px-2.5 py-1 rounded-md">
                    <Tag className="w-3 h-3" />
                    {item.category}
                  </span>
                </div>

                {/* Info Content */}
                <div className="p-5 relative">
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors flex items-center justify-between">
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}