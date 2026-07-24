'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  // Nomor WhatsApp bisnis aktif
  const phoneNumber = '6281511554976';

  const [formData, setFormData] = useState({
    nama: '',
    layanan: 'Sablon DTF High-Res',
    jumlah: '12',
    catatan: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `Halo ASALRAME DIGITAL SABLON, saya mau pesan:\n\n` +
      `*Nama:* ${formData.nama}\n` +
      `*Layanan:* ${formData.layanan}\n` +
      `*Jumlah:* ${formData.jumlah} pcs\n` +
      `*Catatan:* ${formData.catatan || '-'}\n\n` +
      `Mohon info estimasi harga dan waktu pengerjaannya. Terima kasih!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="kontak" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest text-amber-400 uppercase bg-amber-950/50 border border-amber-800/50 px-3 py-1 rounded-full"
          >
            Hubungi Kami
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight"
          >
            Mulai Pesan atau Konsultasi
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 mt-4 text-base sm:text-lg"
          >
            Isi formulir di bawah ini untuk langsung terhubung dengan admin kami via WhatsApp.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info Kontak & Lokasi */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
              <h3 className="text-xl font-bold text-white mb-4">Informasi Workshop</h3>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/20 text-amber-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Alamat Studio</h4>
                  <p className="text-sm text-zinc-400 mt-1">
                    Kp. Cijapar RT/RW 01/04 Desa Lumpang, Kec. Parungpanjang, Bogor, Jawa Barat 16360
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-400">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">WhatsApp & Telepon</h4>
                  <p className="text-sm text-zinc-400 mt-1">0815-1155-4976</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-purple-400/10 border border-purple-400/20 text-purple-400">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Jam Operasional</h4>
                  <p className="text-sm text-zinc-400 mt-1">
                    Senin - Sabtu: 09:00 - 21:00 WIB
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Minggu & Hari Libur Nasional: Libur
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Order */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  placeholder="Masukkan nama Anda"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">Pilih Layanan</label>
                  <select
                    value={formData.layanan}
                    onChange={(e) => setFormData({ ...formData, layanan: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white focus:outline-none focus:border-amber-400 transition-colors"
                  >
                    <option value="Sablon DTF High-Res">Sablon DTF High-Res</option>
                    <option value="Jersey Sport Full Printing Sublimasi">Jersey Sport Full Printing Sublimasi</option>
                    <option value="Kaos Sablon Manual Plastisol">Kaos Sablon Manual Plastisol</option>
                    <option value="Polo Shirt Bordir Komputer">Polo Shirt Bordir Komputer</option>
                    <option value="Custom Merchandise">Custom Merchandise</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">Jumlah Estimasi (Pcs)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formData.jumlah}
                    onChange={(e) => setFormData({ ...formData, jumlah: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Catatan Pesanan (Opsional)</label>
                <textarea
                  rows={4}
                  placeholder="Tuliskan warna baju, posisi cetak, atau pertanyaan kamu..."
                  value={formData.catatan}
                  onChange={(e) => setFormData({ ...formData, catatan: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-cyan-400 to-purple-500 text-black font-extrabold text-base hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-amber-400/10"
              >
                <Send className="w-5 h-5" />
                <span>Kirim Pesanan via WhatsApp</span>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}