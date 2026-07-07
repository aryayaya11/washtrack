'use client';

import { FadeIn, HoverScale } from './animations';
import { Smartphone, MessageCircle, Handshake, AlertTriangle, Check } from 'lucide-react';

const risks = [
  {
    id: 1,
    risk: 'Laundry malas memakai sistem',
    mitigation: 'UI sangat sederhana & intuitif',
    icon: <Smartphone className="w-6 h-6" />,
    gradient: 'from-rose-500 to-pink-600',
    mitigationGradient: 'from-green-500 to-emerald-600',
    detail: 'Desain UI yang dibuat semudah WhatsApp — bahkan untuk laundry yang tidak melek teknologi.',
  },
  {
    id: 2,
    risk: 'Mahasiswa tetap menggunakan WA',
    mitigation: 'WA terintegrasi otomatis',
    icon: <MessageCircle className="w-6 h-6" />,
    gradient: 'from-amber-500 to-orange-600',
    mitigationGradient: 'from-blue-500 to-indigo-600',
    detail: 'WashTrack mengirim notifikasi via WA otomatis — sehingga mahasiswa tetap bisa pakai WA tanpa kehilangan fitur tracking.',
  },
  {
    id: 3,
    risk: 'Sulit mendapatkan partner laundry',
    mitigation: 'Gratis 3 bulan pertama',
    icon: <Handshake className="w-6 h-6" />,
    gradient: 'from-violet-500 to-purple-600',
    mitigationGradient: 'from-cyan-500 to-blue-600',
    detail: 'Program onboarding gratis selama 3 bulan pertama untuk laundry yang baru bergabung — zero risk untuk mitra baru.',
  },
];

export default function RisksSection() {
  return (
    <section id="risks" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-sm font-medium mb-4 shadow-sm">
            <AlertTriangle className="w-4 h-4" /> Analisis Risiko
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Risiko & <span className="gradient-text-warm">Mitigasi</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Kami mengidentifikasi tantangan utama dan menyiapkan solusi konkret.
          </p>
        </FadeIn>

        <div className="space-y-6">
          {risks.map((risk, i) => (
            <FadeIn key={risk.id} delay={i * 0.12}>
              <HoverScale scale={1.01}>
                <div className="bg-white/80 backdrop-blur-md border border-slate-200 shadow-sm rounded-3xl p-6 md:p-8">
                  <div className="grid md:grid-cols-[1fr_auto_1fr] gap-6 items-start">
                    {/* Risk Side */}
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${risk.gradient} flex items-center justify-center text-2xl flex-shrink-0 shadow-lg text-white`}>
                        {risk.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200">
                            RISIKO {risk.id}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-2">{risk.risk}</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">{risk.detail}</p>
                      </div>
                    </div>

                    {/* Arrow — visible only on desktop */}
                    <div className="hidden md:flex items-center justify-center self-center">
                      <div className="text-2xl text-slate-300">→</div>
                    </div>

                    {/* Mitigation Side */}
                    <div
                      className="flex items-start gap-4 p-4 rounded-2xl relative overflow-hidden bg-green-50 border border-green-200"
                    >
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${risk.mitigationGradient} flex items-center justify-center text-base flex-shrink-0 shadow-md text-white`}>
                        <Check className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-green-700 mb-1 uppercase tracking-wide">Mitigasi</p>
                        <p className="text-green-900 font-bold">{risk.mitigation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </HoverScale>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
