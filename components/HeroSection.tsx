'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

const stats = [
  { value: '10K+', label: 'Mahasiswa Aktif' },
  { value: '500+', label: 'Mitra Laundry' },
  { value: '98%', label: 'Kepuasan Pelanggan' },
  { value: 'Rp1rb', label: 'Biaya per Transaksi' },
];

import { Inbox, Droplets, Wind, Shirt, CheckCircle2, GraduationCap, MessageCircle } from 'lucide-react';

const TrackingSteps = [
  { label: 'Diterima', color: '#6366f1', icon: <Inbox className="w-5 h-5" /> },
  { label: 'Dicuci', color: '#22d3ee', icon: <Droplets className="w-5 h-5" /> },
  { label: 'Dikeringkan', color: '#fb923c', icon: <Wind className="w-5 h-5" /> },
  { label: 'Disetrika', color: '#a78bfa', icon: <Shirt className="w-5 h-5" /> },
  { label: 'Siap Ambil', color: '#4ade80', icon: <CheckCircle2 className="w-5 h-5" /> },
];

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Animated BG Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 60, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -60, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-3xl"
        />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,210,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,210,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 text-sm font-medium">
            <span className="relative flex w-2 h-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
            </span>
            Inovasi Bisnis Mahasiswa Kos <GraduationCap className="w-4 h-4 ml-1" />
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6 text-slate-800"
        >
          Laundry Kamu{' '}
          <span className="gradient-text block md:inline">Terpantau.</span>
          <br className="hidden md:block" />
          <span className="text-slate-500">Selesai Tepat Waktu.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-center text-slate-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Platform yang menghubungkan laundry di sekitar kos dengan mahasiswa.
          <strong className="text-slate-800"> Tracking real-time, notifikasi otomatis,</strong> dan bandingkan harga terbaik.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link href="/dashboard">
            <motion.button
              id="hero-cta-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold text-base shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-shadow flex items-center gap-2"
            >
              Mulai Sekarang
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </motion.button>
          </Link>
          <Link href="/track">
            <motion.button
              id="hero-cta-secondary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-2xl border border-slate-200 text-slate-700 bg-white/50 hover:bg-white font-semibold text-base transition-colors flex items-center gap-2 shadow-sm"
            >
              <span className="text-cyan-500">▶</span> Lihat Demo
            </motion.button>
          </Link>
        </motion.div>

        {/* Tracking Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative max-w-3xl mx-auto"
        >
          <div className="bg-white/80 backdrop-blur-2xl p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-2xl shadow-cyan-500/10">
            {/* Card Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-slate-500 text-sm mb-1">Order #WT-2024-0847</p>
                <p className="text-slate-800 font-bold text-lg">Laundry Pak Heri ⭐ 4.9</p>
              </div>
              <span className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 font-medium text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Sedang Diproses
              </span>
            </div>

            {/* Progress Steps */}
            <div className="relative">
              {/* Connector line */}
              <div className="absolute top-5 left-5 right-5 h-0.5 bg-slate-100 hidden md:block" />
              <motion.div
                className="absolute top-5 left-5 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 hidden md:block"
                initial={{ width: '0%' }}
                animate={{ width: '60%' }}
                transition={{ duration: 2, delay: 1 }}
              />

              <div className="flex flex-col md:flex-row gap-4 md:gap-0 md:justify-between">
                {TrackingSteps.map((step, i) => (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.15, type: 'spring', stiffness: 200 }}
                    className="flex flex-row md:flex-col items-center gap-3 md:gap-2 md:flex-1 md:items-center"
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg relative z-10 transition-all duration-300 ${
                        i <= 2
                          ? 'bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/30 text-white'
                          : 'bg-slate-50 border border-slate-200 text-slate-400'
                      }`}
                    >
                      {step.icon}
                    </div>
                    <div className="md:text-center">
                      <p className={`text-xs font-semibold ${i <= 2 ? 'text-slate-800' : 'text-slate-400'}`}>
                        {step.label}
                      </p>
                      {i <= 2 && <p className="text-xs text-cyan-500 hidden md:block">✓ Selesai</p>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom info */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <p className="text-slate-500 text-sm">🕐 Estimasi selesai: <span className="text-slate-800 font-bold">2 jam lagi</span></p>
              <button className="text-sm text-cyan-600 hover:text-cyan-700 font-bold transition-colors">
                Hubungi WA →
              </button>
            </div>
          </div>

          {/* Floating notification card */}
          <motion.div
            initial={{ opacity: 0, x: 30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1.5, duration: 0.7 }}
            className="float-anim absolute -right-4 -bottom-6 bg-white border border-green-100 rounded-2xl p-3.5 shadow-xl shadow-green-500/10 flex items-center gap-3 w-64"
          >
            <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center text-lg flex-shrink-0">
              <MessageCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">WhatsApp Notifikasi</p>
              <p className="text-sm text-slate-800 font-bold">Laundry Anda siap diambil!</p>
            </div>
          </motion.div>

          {/* Floating QR card */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1.8, duration: 0.7 }}
            className="float-anim absolute -left-4 -top-6 bg-white border border-cyan-100 rounded-2xl p-3.5 shadow-xl shadow-cyan-500/10"
            style={{ animationDelay: '2s' }}
          >
            <div className="grid grid-cols-4 gap-0.5 w-14 h-14">
              {Array.from({ length: 16 }).map((_, i) => (
                <div
                  key={i}
                  className={`rounded-sm ${[0,1,4,5,2,7,8,11,12,13,14,15,6,10].includes(i) ? 'bg-cyan-500' : 'bg-cyan-50'}`}
                />
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-1 text-center font-medium">QR Order</p>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="text-center p-4 rounded-2xl bg-white border border-slate-100 shadow-sm"
            >
              <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</p>
              <p className="text-slate-500 text-sm mt-1 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
