'use client';

import { useState, useEffect, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';

type OrderStatus = 'diterima' | 'dicuci' | 'dikeringkan' | 'disetrika' | 'siap_ambil' | 'selesai';
const STATUS_CONFIG: Record<OrderStatus, { label: string }> = {
  diterima:    { label: 'Pesanan Diterima' },
  dicuci:      { label: 'Sedang Dicuci' },
  dikeringkan: { label: 'Sedang Dikeringkan' },
  disetrika:   { label: 'Sedang Disetrika' },
  siap_ambil:  { label: 'Siap Diambil' },
  selesai:     { label: 'Selesai' },
};

const getStatusSteps = (serviceType?: string): OrderStatus[] => {
  if (serviceType === 'setrika') {
    return ['diterima', 'disetrika', 'siap_ambil', 'selesai'];
  }
  if (serviceType === 'cuci' || serviceType === 'cuci_lipat') {
    return ['diterima', 'dicuci', 'dikeringkan', 'siap_ambil', 'selesai'];
  }
  return ['diterima', 'dicuci', 'dikeringkan', 'disetrika', 'siap_ambil', 'selesai'];
};

interface Order {
  id: string;
  qr: string;
  customer: string;
  phone: string;
  items: string;
  weight: number;
  price: number;
  status: OrderStatus;
  paymentStatus: 'pending' | 'paid';
  createdAt: string;
  estimasi: string;
  catatan?: string;
  serviceType?: string;
}

export default function PaymentPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  useEffect(() => {
    let saved = localStorage.getItem('washtrack_orders');
    if (!saved) {
      const INITIAL_ORDERS: Order[] = [
        { id: 'WT-001', qr: '🔲', customer: 'Budi Santoso', phone: '081234567890', items: 'Baju, Celana, Kaos', weight: 3.5, price: 17500, status: 'dicuci', paymentStatus: 'paid', createdAt: '08:30', estimasi: '14:00', catatan: 'Jangan pakai pewangi', serviceType: 'cuci_lipat' },
        { id: 'WT-002', qr: '🔲', customer: 'Rina Dewi', phone: '082198765432', items: 'Baju + Seprai', weight: 5, price: 25000, status: 'dikeringkan', paymentStatus: 'paid', createdAt: '09:15', estimasi: '15:30', catatan: '', serviceType: 'cuci_lipat' },
        { id: 'WT-003', qr: '🔲', customer: 'Kamu (Demo)', phone: '081218646184', items: 'Jas, Kemeja', weight: 2, price: 28000, status: 'disetrika', paymentStatus: 'paid', createdAt: '10:00', estimasi: '13:00', catatan: 'Demo WashTrack — nomormu sendiri!', serviceType: 'cuci_setrika' },
        { id: 'WT-004', qr: '🔲', customer: 'Siti Lestari', phone: '081345678901', items: 'Baju 4 pcs', weight: 2.5, price: 12500, status: 'siap_ambil', paymentStatus: 'paid', createdAt: '07:00', estimasi: '12:00', catatan: '', serviceType: 'cuci_lipat' },
        { id: 'WT-005', qr: '🔲', customer: 'Dian Rahma', phone: '082234567801', items: 'Bed cover, Bantal', weight: 4, price: 32000, status: 'diterima', paymentStatus: 'pending', createdAt: '11:30', estimasi: '17:00', catatan: 'Cover anak', serviceType: 'cuci_lipat' },
        { id: 'WT-006', qr: '🔲', customer: 'Hendra Wijaya', phone: '081567890123', items: 'Baju 7 pcs, Celana 2', weight: 4.5, price: 22500, status: 'selesai', paymentStatus: 'paid', createdAt: '06:00', estimasi: '10:00', catatan: '', serviceType: 'cuci_lipat' },
      ];
      localStorage.setItem('washtrack_orders', JSON.stringify(INITIAL_ORDERS));
      saved = JSON.stringify(INITIAL_ORDERS);
    }

    const orders = JSON.parse(saved) as Order[];
    const found = orders.find((o) => o.id === id) || null;

    const timer = setTimeout(() => {
      setOrder(found);
      setIsLoaded(true);
    }, 0);

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'washtrack_orders' && e.newValue) {
        const parsed = JSON.parse(e.newValue) as Order[];
        const foundNew = parsed.find((o) => o.id === id) || null;
        setOrder(foundNew);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [id]);

  const handlePay = () => {
    setIsPaying(true);
    setTimeout(() => {
      const saved = localStorage.getItem('washtrack_orders');
      if (saved) {
        const orders = JSON.parse(saved) as Order[];
        const updatedOrders = orders.map((o) => {
          if (o.id === id) {
            return { ...o, paymentStatus: 'paid' as const };
          }
          return o;
        });
        localStorage.setItem('washtrack_orders', JSON.stringify(updatedOrders));
        setOrder(prev => prev ? { ...prev, paymentStatus: 'paid' as const } : null);
      }
      setIsPaying(false);
    }, 1500);
  };

  if (!isLoaded) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full"></div></div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-800">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-3xl shadow-xl max-w-sm w-full border border-slate-100 relative overflow-hidden"
      >
        {/* Header */}
        <div className="text-center mb-6 relative z-10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30 mx-auto mb-3">
            <span className="text-white font-bold text-xl">W</span>
          </div>
          <h1 className="text-2xl font-bold">WashTrack Pay</h1>
          <p className="text-slate-500 text-sm mt-1">Invoice: <b>{id}</b></p>
        </div>

        {!order ? (
          <div className="text-center py-10 relative z-10">
            <p className="text-red-500 font-bold">Invoice tidak ditemukan!</p>
            <p className="text-slate-500 text-sm mt-2">Pastikan URL yang Anda buka benar.</p>
          </div>
        ) : (
          <div className="relative z-10">
            {/* Detail Tagihan */}
            <div className="bg-slate-50 p-5 rounded-2xl mb-6 border border-slate-100">
              <div className="flex justify-between mb-2.5">
                <span className="text-slate-500 text-sm">Pelanggan</span>
                <span className="font-bold text-sm">{order.customer}</span>
              </div>
              <div className="flex justify-between mb-2.5">
                <span className="text-slate-500 text-sm">Jenis Layanan</span>
                <span className="font-bold text-sm">
                  {order.serviceType === 'cuci_setrika' ? 'Cuci Setrika' : 
                   order.serviceType === 'cuci' ? 'Cuci Saja' :
                   order.serviceType === 'setrika' ? 'Setrika Saja' : 'Cuci Lipat'}
                </span>
              </div>
              <div className="flex justify-between mb-2.5">
                <span className="text-slate-500 text-sm">Berat</span>
                <span className="font-bold text-sm">{order.weight} kg</span>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-slate-500 text-sm">Item Laundry</span>
                <span className="font-bold text-sm text-right w-1/2 leading-tight">{order.items}</span>
              </div>
              <hr className="border-slate-200 border-dashed mb-4" />
              <div className="flex justify-between items-center">
                <span className="text-slate-600 font-medium">Total Tagihan</span>
                <span className="text-2xl font-black text-cyan-700">Rp {order.price.toLocaleString('id')}</span>
              </div>
            </div>

            {/* QR Code Pelanggan */}
            <div className="bg-slate-50 p-5 rounded-2xl mb-6 border border-slate-100 flex flex-col items-center">
              <p className="text-slate-500 font-bold text-xs mb-3 text-center">QR Code Pesanan Anda</p>
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center">
                <QRCodeSVG value={order.id} size={120} />
              </div>
              <p className="text-slate-400 text-[10px] mt-2.5 text-center leading-normal">
                Tunjukkan QR Code ini kepada kasir saat mengambil laundry Anda
              </p>
            </div>

            <AnimatePresence mode="wait">
              {order.paymentStatus === 'pending' ? (
                <motion.div key="pay-button" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <button
                    onClick={handlePay}
                    disabled={isPaying}
                    className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-md shadow-cyan-500/25 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isPaying ? (
                      <><div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div> Memproses...</>
                    ) : (
                      'Bayar Sekarang (Simulasi QRIS)'
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-400 mt-4">Simulasi: Klik tombol di atas untuk menyelesaikan pembayaran</p>
                </motion.div>
              ) : (
                <motion.div key="tracking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-left py-2">
                  <div className="flex items-center gap-3 mb-6 bg-green-50 p-3 rounded-xl border border-green-100">
                    <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center text-xl font-bold shrink-0">✓</div>
                    <div>
                      <p className="font-bold text-green-700 text-sm">Pembayaran Lunas</p>
                      <p className="text-xs text-green-600">Terima kasih atas pembayaran Anda.</p>
                    </div>
                  </div>
                  
                  <h3 className="text-sm font-bold text-slate-800 mb-4 px-1 flex items-center gap-2">
                    Lacak Pengerjaan <span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span></span>
                  </h3>
                  
                  <div className="space-y-0 relative px-2">
                    {(() => {
                      const steps = getStatusSteps(order.serviceType);
                      return steps.map((step, index) => {
                        const isActive = steps.indexOf(order.status) >= index;
                        const isCurrent = order.status === step;
                        return (
                          <div key={step} className="flex gap-4">
                            <div className="relative flex flex-col items-center">
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold z-10 transition-all ${isActive ? 'bg-gradient-to-br from-cyan-400 to-blue-500 text-white shadow-sm shadow-cyan-500/30' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
                                {isActive ? '✓' : index + 1}
                              </div>
                              {index < steps.length - 1 && (
                                <div className={`w-0.5 min-h-[30px] h-full -mt-1 ${isActive && steps.indexOf(order.status) > index ? 'bg-cyan-400' : 'bg-slate-200'}`} />
                              )}
                            </div>
                            <div className="pb-5 pt-1">
                              <p className={`text-sm font-bold ${isActive ? 'text-slate-800' : 'text-slate-400'}`}>{STATUS_CONFIG[step].label}</p>
                              {isCurrent && <p className="text-xs font-semibold text-cyan-600 mt-0.5 animate-pulse">Sedang diproses...</p>}
                              {index === steps.length - 1 && isActive && <p className="text-xs font-semibold text-green-600 mt-0.5">Sudah diambil. Selesai!</p>}
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Decorative background circle */}
        {order?.paymentStatus === 'paid' && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"
          />
        )}
      </motion.div>
    </div>
  );
}
