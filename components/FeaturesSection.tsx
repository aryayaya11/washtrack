'use client';

import { FadeIn, HoverScale } from './animations';
import { MapPin, Bell, QrCode, Wallet, Trophy, Sparkles } from 'lucide-react';

const features = [
  {
    id: 'tracking',
    icon: <MapPin className="w-6 h-6" />,
    title: 'Real-Time Tracking',
    gradient: 'from-cyan-400 to-blue-500',
    glowColor: 'rgba(0,210,255,0.05)',
    description: 'Pantau status laundri kamu dari diterima hingga siap diambil — semuanya live.',
    steps: [
      { label: 'Diterima', done: true },
      { label: 'Dicuci', done: true },
      { label: 'Dikeringkan', done: true },
      { label: 'Disetrika', done: false },
      { label: 'Siap Ambil', done: false },
    ],
  },
  {
    id: 'notification',
    icon: <Bell className="w-6 h-6" />,
    title: 'Notifikasi WhatsApp',
    gradient: 'from-green-400 to-emerald-500',
    glowColor: 'rgba(16,185,129,0.05)',
    description: 'Terima notifikasi WA otomatis saat laundrimu selesai. Tidak ada yang terlewat.',
    preview: {
      sender: 'WashTrack',
      time: '14:32',
      messages: [
        { text: '✅ Laundry Anda telah selesai!', own: false },
        { text: '📍 Siap diambil di Laundry Pak Heri', own: false },
        { text: 'Oke, makasih! Segera diambil 👍', own: true },
      ],
    },
  },
  {
    id: 'qr',
    icon: <QrCode className="w-6 h-6" />,
    title: 'QR Code Tracking',
    gradient: 'from-blue-400 to-indigo-500',
    glowColor: 'rgba(59,130,246,0.05)',
    description: 'Setiap laundry diberi QR unik. Tidak ada lagi baju tertukar atau kehilangan.',
    benefits: ['Tidak ada baju tertukar', 'Tracking akurat', 'Identitas jelas', 'Anti kehilangan'],
  },
  {
    id: 'compare',
    icon: <Wallet className="w-6 h-6" />,
    title: 'Price Comparison',
    gradient: 'from-orange-400 to-rose-400',
    glowColor: 'rgba(251,146,60,0.05)',
    description: 'Bandingkan harga, estimasi, dan rating laundry sekitar kos dalam satu tampilan.',
    shops: [
      { name: 'Laundry Pak Heri', price: 'Rp5.000/kg', est: '1 hari', rating: 4.9, best: true },
      { name: 'Cuci Bersih', price: 'Rp6.000/kg', est: '2 hari', rating: 4.7, best: false },
      { name: 'Laundry Express', price: 'Rp8.000/kg', est: '3 jam', rating: 4.8, best: false },
    ],
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" /> Fitur Unggulan
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Semua yang Kamu Butuhkan<br />
            <span className="gradient-text">dalam Satu Platform</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Dirancang khusus untuk mahasiswa kos dan laundry UMKM Indonesia.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <FadeIn key={feature.id} delay={index * 0.1}>
              <HoverScale>
                <div
                  className="bg-white/80 backdrop-blur-2xl border border-slate-100 shadow-xl p-7 h-full relative overflow-hidden rounded-3xl transition-all"
                  style={{ boxShadow: `0 10px 40px ${feature.glowColor}` }}
                >
                  {/* BG gradient */}
                  <div className={`absolute top-0 right-0 w-40 h-40 rounded-full bg-gradient-to-br ${feature.gradient} opacity-10 -translate-y-12 translate-x-12 blur-2xl`} />

                  <div className="flex items-start gap-4 mb-5 relative z-10">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/20 flex-shrink-0 text-white`}>
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800">{feature.title}</h3>
                      <p className="text-slate-500 text-sm mt-1 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>

                  {/* Feature-specific preview */}
                  {feature.steps && (
                    <div className="space-y-2.5 mt-4 relative z-10">
                      {feature.steps.map((step, i) => (
                        <div key={step.label} className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                            step.done ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/20' : 'bg-slate-50 text-slate-400 border border-slate-200'
                          }`}>
                            {step.done ? '✓' : i + 1}
                          </div>
                          <div className={`flex-1 h-1.5 rounded-full ${step.done ? 'bg-gradient-to-r from-cyan-400 to-blue-500' : 'bg-slate-100'}`} />
                          <span className={`text-sm font-medium ${step.done ? 'text-slate-800' : 'text-slate-400'}`}>{step.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {feature.preview && (
                    <div className="mt-4 bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative z-10">
                      <div className="bg-[#075e54] px-4 py-2.5 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm text-white font-bold">W</div>
                        <div>
                          <p className="text-white font-semibold text-sm leading-none">{feature.preview.sender}</p>
                          <p className="text-white/80 text-[10px] mt-0.5">Online</p>
                        </div>
                      </div>
                      <div className="p-3 space-y-2 bg-[#efeae2]">
                        {feature.preview.messages.map((msg, i) => (
                          <div key={i} className={`flex ${msg.own ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm shadow-sm ${
                              msg.own ? 'bg-[#dcf8c6] text-slate-800 rounded-tr-none' : 'bg-white text-slate-800 rounded-tl-none'
                            }`}>
                              {msg.text}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {feature.benefits && (
                    <div className="mt-4 grid grid-cols-2 gap-2 relative z-10">
                      {feature.benefits.map((b) => (
                        <div key={b} className="flex items-center gap-2 text-sm">
                          <span className="w-5 h-5 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center text-xs font-bold">✓</span>
                          <span className="text-slate-600 font-medium">{b}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {feature.shops && (
                    <div className="mt-4 space-y-2 relative z-10">
                      {feature.shops.map((shop) => (
                        <div key={shop.name} className={`flex items-center justify-between px-3 py-2.5 rounded-xl ${
                          shop.best ? 'bg-orange-50 border border-orange-200 shadow-sm' : 'bg-slate-50 border border-slate-100'
                        }`}>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{shop.name}</p>
                            <p className="text-xs text-slate-500">{shop.est} · ⭐ {shop.rating}</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-sm font-bold ${shop.best ? 'text-orange-600' : 'text-slate-700'}`}>{shop.price}</p>
                            {shop.best && <span className="text-xs text-orange-500 font-bold flex items-center justify-end gap-1"><Trophy className="w-3 h-3" /> Termurah</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </HoverScale>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
