'use client';

import { FadeIn, HoverScale } from './animations';
import { Handshake, Settings, Key, Lightbulb, Heart, Megaphone, Users, LineChart, Banknote, BarChart3 } from 'lucide-react';

const bmcData = {
  keyPartners: {
    title: 'Key Partners',
    icon: <Handshake className="w-4 h-4" />,
    color: 'from-violet-500 to-purple-600 text-white',
    border: 'border-violet-500/20',
    bg: 'bg-violet-500/5',
    items: ['Laundry UMKM', 'Pemilik Kos', 'Kampus & BEM', 'WhatsApp Business API'],
  },
  keyActivities: {
    title: 'Key Activities',
    icon: <Settings className="w-4 h-4" />,
    color: 'from-blue-500 to-indigo-600 text-white',
    border: 'border-blue-500/20',
    bg: 'bg-blue-500/5',
    items: ['Maintenance Aplikasi', 'Onboarding Laundry', 'Customer Support', 'Marketing Digital'],
  },
  keyResources: {
    title: 'Key Resources',
    icon: <Key className="w-4 h-4" />,
    color: 'from-cyan-500 to-blue-500 text-white',
    border: 'border-cyan-500/20',
    bg: 'bg-cyan-500/5',
    items: ['Aplikasi Mobile', 'Server & Database', 'Database Pelanggan', 'Partner Laundry'],
  },
  valueProposition: {
    title: 'Value Proposition',
    icon: <Lightbulb className="w-4 h-4" />,
    color: 'from-indigo-500 to-cyan-500 text-white',
    border: 'border-indigo-500/30',
    bg: 'bg-indigo-500/8',
    items: [
      '📱 Tracking real-time',
      '🔔 Notifikasi otomatis',
      '💰 Price comparison',
      '🔲 QR anti-tertukar',
      '📊 Pencatatan otomatis',
      '⭐ Kurangi komplain',
    ],
    highlight: true,
  },
  customerRelationships: {
    title: 'Customer Relationships',
    icon: <Heart className="w-4 h-4" />,
    color: 'from-pink-500 to-rose-600 text-white',
    border: 'border-pink-500/20',
    bg: 'bg-pink-500/5',
    items: ['Loyalty Points', 'Reminder Otomatis', 'Customer Support', 'Rating & Review'],
  },
  channels: {
    title: 'Channels',
    icon: <Megaphone className="w-4 h-4" />,
    color: 'from-orange-500 to-amber-500 text-white',
    border: 'border-orange-500/20',
    bg: 'bg-orange-500/5',
    items: ['Instagram & TikTok', 'Kampus Partnership', 'Komunitas Kos', 'Word of Mouth'],
  },
  customerSegments: {
    title: 'Customer Segments',
    icon: <Users className="w-4 h-4" />,
    color: 'from-emerald-500 to-green-600 text-white',
    border: 'border-emerald-500/20',
    bg: 'bg-emerald-500/5',
    items: ['Mahasiswa Kos 🎓', 'Pekerja Rantau 💼', 'Laundry UMKM 🏪'],
  },
  costStructure: {
    title: 'Cost Structure',
    icon: <LineChart className="w-4 h-4" />,
    color: 'from-red-500 to-rose-600 text-white',
    border: 'border-red-500/20',
    bg: 'bg-red-500/5',
    items: ['Server & Infrastruktur', 'Developer & Designer', 'Marketing & Ads', 'Operasional'],
  },
  revenueStreams: {
    title: 'Revenue Streams',
    icon: <Banknote className="w-4 h-4" />,
    color: 'from-green-500 to-emerald-600 text-white',
    border: 'border-green-500/20',
    bg: 'bg-green-500/5',
    items: [
      'B2B: Subscription Rp50k–150k/bln',
      'B2C: Rp1.000/transaksi',
      'Ads: Promosi laundry sekitar kos',
    ],
  },
};

interface BMCCardProps {
  data: typeof bmcData.keyPartners;
  className?: string;
}

function BMCCard({ data, className = '' }: BMCCardProps) {
  return (
    <HoverScale scale={1.02}>
      <div className={`bg-white/80 backdrop-blur-md border border-slate-200 shadow-sm rounded-2xl p-5 h-full ${className}`}>
        <div className="flex items-center gap-2 mb-3">
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${data.color} flex items-center justify-center text-base flex-shrink-0`}>
            {data.icon}
          </div>
          <h4 className="font-bold text-slate-800 text-sm">{data.title}</h4>
        </div>
        <ul className="space-y-1.5">
          {data.items.map((item) => (
            <li key={item} className="text-slate-500 text-xs flex items-start gap-1.5">
              <span className="text-cyan-500 mt-0.5 flex-shrink-0">•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </HoverScale>
  );
}

export default function BMCSection() {
  return (
    <section id="bmc" className="py-24 px-6 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.05] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 text-sm font-medium mb-4">
            <BarChart3 className="w-4 h-4" /> Business Model Canvas
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Model Bisnis <span className="gradient-text">WashTrack</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Ekosistem yang menguntungkan mahasiswa, laundry, dan platform.
          </p>
        </FadeIn>

        {/* Revenue Pills */}
        <FadeIn delay={0.1} className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { label: 'B2B Subscription', value: 'Rp50k–150k/bln', color: 'from-indigo-500 to-purple-500' },
            { label: 'B2C per Transaksi', value: 'Rp1.000', color: 'from-cyan-500 to-blue-500' },
            { label: 'Ads Platform', value: 'Promo Sekitar Kos', color: 'from-orange-500 to-pink-500' },
          ].map((rev) => (
            <div key={rev.label} className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${rev.color}`} />
              <div>
                <p className="text-xs text-slate-500">{rev.label}</p>
                <p className="text-sm font-bold text-slate-800">{rev.value}</p>
              </div>
            </div>
          ))}
        </FadeIn>

        {/* BMC Grid */}
        <FadeIn delay={0.15}>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {/* Row 1 */}
            <div className="md:col-span-1 lg:col-span-1">
              <BMCCard data={bmcData.keyPartners} className="h-full" />
            </div>

            <div className="md:col-span-1 lg:col-span-1 grid grid-rows-2 gap-3">
              <BMCCard data={bmcData.keyActivities} />
              <BMCCard data={bmcData.keyResources} />
            </div>

            {/* Center - Value Proposition (highlighted) */}
            <div className="md:col-span-1 lg:col-span-1 relative">
              <HoverScale scale={1.02}>
                <div
                  className="h-full p-5 rounded-2xl border border-cyan-200 relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, rgba(0,210,255,0.08), rgba(58,123,213,0.05))' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-transparent" />
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-base flex-shrink-0 text-white">
                        <Lightbulb className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-slate-800 text-sm">Value Proposition</h4>
                    </div>
                    <ul className="space-y-2">
                      {bmcData.valueProposition.items.map((item) => (
                        <li key={item} className="text-slate-600 text-xs flex items-center gap-1.5 font-medium">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </HoverScale>
            </div>

            <div className="md:col-span-1 lg:col-span-1 grid grid-rows-2 gap-3">
              <BMCCard data={bmcData.customerRelationships} />
              <BMCCard data={bmcData.channels} />
            </div>

            <div className="md:col-span-1 lg:col-span-1">
              <BMCCard data={bmcData.customerSegments} className="h-full" />
            </div>

            {/* Row 2 - Cost & Revenue */}
            <div className="md:col-span-3 lg:col-span-2">
              <BMCCard data={bmcData.costStructure} />
            </div>
            <div className="hidden lg:block" />
            <div className="md:col-span-3 lg:col-span-2">
              <BMCCard data={bmcData.revenueStreams} />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
