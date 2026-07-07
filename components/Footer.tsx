'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FadeIn } from './animations';
import { Rocket, Store, GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="relative pt-20 pb-10 px-6 overflow-hidden border-t border-slate-100 bg-[#F8FAFC]">
      {/* CTA Section */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <FadeIn>
          <div className="bg-white/80 backdrop-blur-2xl border border-slate-200 shadow-xl shadow-cyan-500/10 p-10 md:p-16 rounded-[2.5rem] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-blue-500/5 pointer-events-none" />
            <div className="relative">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-600 text-sm font-medium mb-6">
                <Rocket className="w-4 h-4 mr-2" /> Mulai Sekarang — Gratis 3 Bulan
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4 leading-tight">
                Siap Bergabung dengan<br />
                <span className="gradient-text">WashTrack?</span>
              </h2>
              <p className="text-slate-500 text-lg mb-8 max-w-xl mx-auto">
                Daftarkan laundry Anda sekarang dan nikmati 3 bulan pertama gratis. Tidak ada risiko.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
              <Link href="/dashboard">
                <motion.button
                  id="footer-cta-laundry"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-shadow"
                >
                  <span className="flex items-center gap-2">Daftar sebagai Laundry <Store className="w-4 h-4" /></span>
                </motion.button>
              </Link>
              <Link href="/track">
                <motion.button
                  id="footer-cta-user"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-4 rounded-2xl border border-slate-200 text-slate-700 font-semibold bg-white/50 hover:bg-white transition-colors shadow-sm"
                >
                  <span className="flex items-center gap-2">Daftar sebagai Pengguna <GraduationCap className="w-4 h-4" /></span>
                </motion.button>
              </Link>
                <Link href="/dashboard">
                  <motion.button
                    id="footer-cta-demo"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-8 py-4 rounded-2xl bg-slate-800 text-white font-bold shadow-xl shadow-slate-800/20 hover:shadow-slate-800/40 transition-shadow flex items-center gap-2"
                  >
                    <span className="text-cyan-400">▶</span> Coba Demo Dashboard
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <span className="text-white font-bold text-sm">W</span>
              </div>
              <span className="font-bold text-xl text-slate-800 tracking-tight">
                Wash<span className="gradient-text">Track</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Platform laundry tracking untuk mahasiswa kos Indonesia.
            </p>
          </div>

          {[
            {
              title: 'Produk',
              links: [
                { label: 'Fitur Tracking', href: '/#features' },
                { label: 'QR Code', href: '/#features' },
                { label: 'Price Comparison', href: '/#features' },
                { label: 'Notifikasi WA', href: '/#features' },
              ],
            },
            {
              title: 'Bisnis',
              links: [
                { label: 'Mitra Laundry', href: '/#bmc' },
                { label: 'Business Model', href: '/#bmc' },
                { label: 'Analisis Risiko', href: '/#risks' },
                { label: 'Demo Dashboard', href: '/dashboard' },
              ],
            },
            {
              title: 'Lainnya',
              links: [
                { label: 'Lacak Pesanan', href: '/track' },
                { label: 'Dashboard Kasir', href: '/dashboard' },
                { label: 'Hubungi Kami', href: '/#contact' },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h5 className="text-slate-800 font-bold mb-3 text-sm">{col.title}</h5>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-slate-500 hover:text-cyan-600 text-sm transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} WashTrack. Inovasi Bisnis Mahasiswa Indonesia.
          </p>
          <div className="flex items-center gap-4 text-slate-400 text-sm">
            <Link href="#" className="hover:text-cyan-600 transition-colors">Kebijakan Privasi</Link>
            <Link href="#" className="hover:text-cyan-600 transition-colors">Syarat Penggunaan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
