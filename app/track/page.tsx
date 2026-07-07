'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import QRScannerCustom from '@/components/QRScannerCustom';

export default function TrackingPortal() {
  const [invoice, setInvoice] = useState('');
  // Using a ref-like pattern: loading state resets naturally when component remounts (e.g., browser Back)
  const [isLoading, setIsLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const router = useRouter();

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoice.trim()) return;
    
    setIsLoading(true);
    // Langsung arahkan ke halaman detail tagihan / tracking yang sudah ada
    router.push(`/pay/${invoice.toUpperCase()}`);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
      {/* Navbar Minimalis */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-50">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <span className="text-white font-bold text-sm">W</span>
          </div>
          <span className="font-bold text-xl text-slate-800 tracking-tight">Wash<span className="text-cyan-600">Track</span></span>
        </Link>
        <Link href="/dashboard" className="text-sm text-slate-500 hover:text-cyan-600 font-medium transition-colors">Ke Dashboard Kasir</Link>
      </div>

      {/* Dekorasi Background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-400/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[2rem] shadow-xl shadow-cyan-500/5 border border-slate-200 relative z-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30 mx-auto mb-5 border border-cyan-300">
              <span className="text-white font-bold text-3xl">🔍</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Lacak Laundry Anda</h1>
            <p className="text-slate-500 text-sm leading-relaxed">Masukkan nomor tagihan (Invoice ID) Anda untuk melihat progres pengerjaan secara real-time.</p>
          </div>

          <form onSubmit={handleTrack} className="space-y-5">
            <div>
              <label htmlFor="invoice" className="block text-sm font-semibold text-slate-600 mb-2 ml-1">Nomor Tagihan</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-slate-400 font-bold group-focus-within:text-cyan-500 transition-colors">#</span>
                </div>
                <input
                  type="text"
                  id="invoice"
                  value={invoice}
                  onChange={(e) => setInvoice(e.target.value)}
                  placeholder="Contoh: WT-001"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-10 pr-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-medium tracking-wide uppercase shadow-sm"
                  required
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isLoading || !invoice}
                className="flex-1 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white font-bold py-4 px-4 rounded-2xl transition-all shadow-md shadow-cyan-500/25 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <><div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div> Memproses...</>
                ) : (
                  'Lacak Pesanan'
                )}
              </button>
              <button
                type="button"
                onClick={() => setIsScanning(true)}
                className="w-16 flex-shrink-0 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold rounded-2xl transition-all flex items-center justify-center shadow-sm"
                title="Scan QR Code"
              >
                📷
              </button>
            </div>
          </form>

          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-0 z-50 bg-white rounded-[2rem] p-6 flex flex-col shadow-2xl border border-slate-200"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-800">Scan QR Tagihan</h3>
                  <button onClick={() => setIsScanning(false)} className="text-slate-400 hover:text-slate-600 font-bold text-xl">×</button>
                </div>
                <div className="flex-1 relative bg-slate-100 rounded-2xl overflow-hidden border-4 border-slate-100 shadow-inner flex items-center justify-center min-h-[300px]">
                  <QRScannerCustom
                    onScan={(code: string) => {
                      if (code) {
                        setInvoice(code);
                        setIsScanning(false);
                        setIsLoading(true);
                        router.push(`/pay/${code.toUpperCase()}`);
                      }
                    }}
                  />
                </div>
                <p className="text-center text-sm text-slate-500 mt-6 font-medium">
                  Arahkan kamera ke QR Code yang ada di tagihan atau plastik laundry Anda
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-slate-200 text-center">
            <p className="text-xs text-slate-500">
              Coba masukkan <span className="text-cyan-600 font-bold cursor-pointer hover:underline" onClick={() => setInvoice('WT-001')}>WT-001</span> atau <span className="text-cyan-600 font-bold cursor-pointer hover:underline" onClick={() => setInvoice('WT-005')}>WT-005</span> untuk demo.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
