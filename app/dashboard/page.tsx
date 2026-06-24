'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import QRScannerCustom from '@/components/QRScannerCustom';

// ── Types ─────────────────────────────────────────────────────────
type OrderStatus = 'diterima' | 'dicuci' | 'dikeringkan' | 'disetrika' | 'siap_ambil' | 'selesai';
type ServiceType = 'cuci_setrika' | 'cuci_lipat' | 'setrika' | 'cuci';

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
  serviceType: ServiceType;
}

const SERVICE_CONFIG: Record<ServiceType, { label: string; pricePerKg: number }> = {
  cuci_setrika: { label: 'Cuci Setrika', pricePerKg: 6000 },
  cuci_lipat:   { label: 'Cuci Lipat',   pricePerKg: 5000 },
  setrika:      { label: 'Setrika Saja',  pricePerKg: 3500 },
  cuci:         { label: 'Cuci Saja',     pricePerKg: 4000 },
};

// ── Initial data ───────────────────────────────────────────────────
const INITIAL_ORDERS: Order[] = [
  { id: 'WT-001', qr: '🔲', customer: 'Budi Santoso', phone: '081234567890', items: 'Baju, Celana, Kaos', weight: 3.5, price: 17500, status: 'dicuci', paymentStatus: 'paid', createdAt: '08:30', estimasi: '14:00', catatan: 'Jangan pakai pewangi', serviceType: 'cuci_lipat' },
  { id: 'WT-002', qr: '🔲', customer: 'Rina Dewi', phone: '082198765432', items: 'Baju + Seprai', weight: 5, price: 25000, status: 'dikeringkan', paymentStatus: 'paid', createdAt: '09:15', estimasi: '15:30', catatan: '', serviceType: 'cuci_lipat' },
  { id: 'WT-003', qr: '🔲', customer: 'Kamu (Demo)', phone: '081218646184', items: 'Jas, Kemeja', weight: 2, price: 28000, status: 'disetrika', paymentStatus: 'paid', createdAt: '10:00', estimasi: '13:00', catatan: 'Demo WashTrack — nomormu sendiri!', serviceType: 'cuci_setrika' },
  { id: 'WT-004', qr: '🔲', customer: 'Siti Lestari', phone: '081345678901', items: 'Baju 4 pcs', weight: 2.5, price: 12500, status: 'siap_ambil', paymentStatus: 'paid', createdAt: '07:00', estimasi: '12:00', catatan: '', serviceType: 'cuci_lipat' },
  { id: 'WT-005', qr: '🔲', customer: 'Dian Rahma', phone: '082234567801', items: 'Bed cover, Bantal', weight: 4, price: 32000, status: 'diterima', paymentStatus: 'pending', createdAt: '11:30', estimasi: '17:00', catatan: 'Cover anak', serviceType: 'cuci_lipat' },
  { id: 'WT-006', qr: '🔲', customer: 'Hendra Wijaya', phone: '081567890123', items: 'Baju 7 pcs, Celana 2', weight: 4.5, price: 22500, status: 'selesai', paymentStatus: 'paid', createdAt: '06:00', estimasi: '10:00', catatan: '', serviceType: 'cuci_lipat' },
];

// ── WA helper: format nomor Indonesia ke format internasional ────────
function toWANumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  if (digits.startsWith('62')) return digits;
  return '62' + digits;
}

function openWhatsApp(phone: string, message: string) {
  const num = toWANumber(phone);
  const url = `https://api.whatsapp.com/send?phone=${num}&text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

// ── Status config ─────────────────────────────────────────────────
const STATUS_CONFIG: Record<OrderStatus, { label: string; icon: string; color: string; bg: string; border: string }> = {
  diterima:    { label: 'Diterima',    icon: '📥', color: 'text-slate-600', bg: 'bg-slate-100',   border: 'border-slate-200' },
  dicuci:      { label: 'Dicuci',      icon: '🫧', color: 'text-blue-600',  bg: 'bg-blue-50',   border: 'border-blue-200' },
  dikeringkan: { label: 'Dikeringkan', icon: '💨', color: 'text-orange-600',bg: 'bg-orange-50', border: 'border-orange-200' },
  disetrika:   { label: 'Disetrika',   icon: '👔', color: 'text-violet-600',bg: 'bg-violet-50', border: 'border-violet-200' },
  siap_ambil:  { label: 'Siap Ambil',  icon: '✅', color: 'text-green-600', bg: 'bg-green-50',  border: 'border-green-200' },
  selesai:     { label: 'Selesai',     icon: '🏁', color: 'text-slate-500', bg: 'bg-slate-50',  border: 'border-slate-200' },
};

function getStatusSteps(serviceType: ServiceType): OrderStatus[] {
  if (serviceType === 'setrika') {
    return ['diterima', 'disetrika', 'siap_ambil', 'selesai'];
  }
  if (serviceType === 'cuci' || serviceType === 'cuci_lipat') {
    return ['diterima', 'dicuci', 'dikeringkan', 'siap_ambil', 'selesai'];
  }
  return ['diterima', 'dicuci', 'dikeringkan', 'disetrika', 'siap_ambil', 'selesai'];
}

function getNextStatus(currentStatus: OrderStatus, serviceType: ServiceType): { next: OrderStatus | null; nextLabel: string } {
  const steps = getStatusSteps(serviceType);
  const currentIndex = steps.indexOf(currentStatus);
  if (currentIndex === -1 || currentIndex === steps.length - 1) {
    return { next: null, nextLabel: '' };
  }
  const next = steps[currentIndex + 1];
  
  const labels: Record<OrderStatus, string> = {
    diterima: 'Diterima',
    dicuci: 'Mulai Cuci',
    dikeringkan: 'Mulai Keringkan',
    disetrika: 'Mulai Setrika',
    siap_ambil: 'Tandai Siap Ambil',
    selesai: 'Konfirmasi Diambil',
  };

  return { next, nextLabel: labels[next] };
}

const STATUS_STEPS: OrderStatus[] = ['diterima', 'dicuci', 'dikeringkan', 'disetrika', 'siap_ambil', 'selesai'];

// ── Sidebar items ─────────────────────────────────────────────────
const SIDEBAR_ITEMS = [
  { id: 'dashboard', icon: '📊', label: 'Dashboard' },
  { id: 'orders',    icon: '🧺', label: 'Pesanan' },
  { id: 'scan',      icon: '🔲', label: 'Scan QR' },
  { id: 'customers', icon: '👥', label: 'Pelanggan' },
  { id: 'notif',     icon: '🔔', label: 'Notifikasi' },
  { id: 'revenue',   icon: '💰', label: 'Pendapatan' },
];

// ── Notification log ───────────────────────────────────────────────
const NOTIF_LOG = [
  { time: '12:01', customer: 'Siti Lestari', message: '✅ Laundry Anda siap diambil di Laundry Pak Heri!', status: 'terkirim' },
  { time: '11:42', customer: 'Andi Pratama', message: '👔 Laundry Anda sedang disetrika. Estimasi selesai 13:00.', status: 'terkirim' },
  { time: '10:05', customer: 'Rina Dewi',    message: '💨 Laundry Anda sedang dikeringkan.', status: 'terkirim' },
  { time: '08:35', customer: 'Budi Santoso', message: '🫧 Laundry Anda sedang dicuci!', status: 'terkirim' },
  { time: '08:31', customer: 'Budi Santoso', message: '📥 Pesanan diterima. ID: WT-001', status: 'terkirim' },
];

export default function DashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'info' } | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scannedOrder, setScannedOrder] = useState<Order | null>(null);
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'semua'>('semua');
  const [newOrderModal, setNewOrderModal] = useState(false);
  const [newOrder, setNewOrder] = useState<{ customer: string; phone: string; items: string; weight: string; catatan: string; serviceType: ServiceType }>({ customer: '', phone: '', items: '', weight: '', catatan: '', serviceType: 'cuci_lipat' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifLog, setNotifLog] = useState(NOTIF_LOG);

  // Sync state with localStorage
  useEffect(() => {
    const saved = localStorage.getItem('washtrack_orders');
    const data = saved ? JSON.parse(saved) : INITIAL_ORDERS;
    if (!saved) {
      localStorage.setItem('washtrack_orders', JSON.stringify(INITIAL_ORDERS));
    }
    
    const timer = setTimeout(() => {
      setOrders(data);
      setIsLoaded(true);
    }, 0);
    
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'washtrack_orders' && e.newValue) {
        setOrders(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('washtrack_orders', JSON.stringify(orders));
    }
  }, [orders, isLoaded]);

  // Prevent rendering until loaded to avoid hydration mismatch
  if (!isLoaded) return <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full"></div></div>;

  // ── Stats ─────────────────────────────────────────────────────
  const aktif = orders.filter(o => o.status !== 'selesai').length;
  const selesaiHari = orders.filter(o => o.status === 'selesai').length;
  const totalRevenue = orders.filter(o => o.status === 'selesai').reduce((a, o) => a + o.price, 0);
  const siapAmbil = orders.filter(o => o.status === 'siap_ambil').length;

  // ── Advance status ─────────────────────────────────────────────
  // ── Update order status ───────────────────────────────────────────
  function updateOrderStatus(id: string, newStatus: OrderStatus) {
    setOrders(prev => prev.map(o => {
      if (o.id !== id) return o;
      if (o.status === newStatus) return o;

      const time = new Date().toLocaleTimeString('id', { hour: '2-digit', minute: '2-digit' });
      const newO = { ...o, status: newStatus };

      if (newStatus === 'siap_ambil') {
        const trackingUrl = `${window.location.origin}/pay/${o.id}`;
        const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${o.id}`;
        const serviceLabel = o.serviceType ? SERVICE_CONFIG[o.serviceType].label : 'Cuci Lipat';
        // 🟢 Kirim WA NYATA ke pelanggan
        const waMsg =
          `${String.fromCodePoint(0x2705)} *WashTrack — Laundry Siap Diambil!*\n\n` +
          `Halo ${o.customer}! ${String.fromCodePoint(0x1F44B)}\n` +
          `Laundry kamu (ID: ${o.id}) sudah selesai dan siap diambil.\n\n` +
          `📌 Layanan: *${serviceLabel}*\n` +
          `${String.fromCodePoint(0x1F4E6)} Item: ${o.items}\n` +
          `${String.fromCodePoint(0x1F4B0)} Total: Rp${o.price.toLocaleString('id')}\n` +
          `${String.fromCodePoint(0x1F4CD)} Lokasi: *Laundry Pak Heri*\n\n` +
          `${String.fromCodePoint(0x1F517)} Tautan Pelacakan:\n${trackingUrl}\n\n` +
          `${String.fromCodePoint(0x1F5BC)}${String.fromCodePoint(0xFE0F)} Tautan Gambar QR Code:\n${qrImageUrl}\n\n` +
          `Silakan tunjukkan QR Code saat mengambil laundry. Terima kasih sudah menggunakan WashTrack! ${String.fromCodePoint(0x1F64F)}`;
        openWhatsApp(o.phone, waMsg);
        setNotifLog(n => [{ time, customer: o.customer, message: `${String.fromCodePoint(0x2705)} Laundry Anda siap diambil di Laundry Pak Heri!`, status: 'terkirim' }, ...n]);
        showToast(`${String.fromCodePoint(0x1F4F2)} WhatsApp terbuka! Pesan siap dikirim ke ${o.customer}`, 'success');
      } else if (newStatus === 'selesai') {
        showToast(`🏁 Order ${o.id} selesai — ${o.customer} sudah ambil`, 'info');
      } else {
        // Notif update status lain (non-WA di demo ini)
        const statusMsg: Record<string, string> = {
          diterima: '📥 Laundry Anda telah diterima.',
          dicuci: '🫧 Laundry Anda sedang dicuci!',
          dikeringkan: '💨 Laundry Anda sedang dikeringkan.',
          disetrika: '👔 Laundry Anda sedang disetrika.',
        };
        const msg = statusMsg[newStatus] ?? `Status diperbarui: ${STATUS_CONFIG[newStatus].label}`;
        setNotifLog(n => [{ time, customer: o.customer, message: msg, status: 'terkirim' }, ...n]);
        showToast(`Status ${o.id} → ${STATUS_CONFIG[newStatus].label} ✓`, 'info');
      }
      return newO;
    }));
    setSelectedOrder(null);
  }

  function advanceStatus(id: string) {
    const order = orders.find(o => o.id === id);
    if (!order) return;
    const { next } = getNextStatus(order.status, order.serviceType);
    if (!next) return;
    updateOrderStatus(id, next);
  }

  function handleStatusSelect(orderId: string, newStatus: OrderStatus) {
    updateOrderStatus(orderId, newStatus);
    setScannedOrder(prev => prev && prev.id === orderId ? { ...prev, status: newStatus } : prev);
  }

  function showToast(msg: string, type: 'success' | 'info') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }

  // ── Add new order ──────────────────────────────────────────────
  function handleAddOrder(e: React.FormEvent) {
    e.preventDefault();
    const id = `WT-${String(orders.length + 1).padStart(3, '0')}`;
    const pricePerKg = SERVICE_CONFIG[newOrder.serviceType].pricePerKg;
    const price = parseFloat(newOrder.weight || '0') * pricePerKg;
    const time = new Date().toLocaleTimeString('id', { hour: '2-digit', minute: '2-digit' });
    const order: Order = {
      id: id, qr: '🔲',
      customer: newOrder.customer,
      phone: newOrder.phone,
      items: newOrder.items,
      weight: parseFloat(newOrder.weight) || 0,
      price,
      status: 'diterima',
      paymentStatus: 'pending',
      createdAt: time,
      estimasi: '+ 1 hari',
      catatan: newOrder.catatan,
      serviceType: newOrder.serviceType,
    };
    const updatedOrders = [order, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('washtrack_orders', JSON.stringify(updatedOrders));

    const trackingUrl = `${window.location.origin}/pay/${id}`;
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${id}`;
    
    const serviceLabel = SERVICE_CONFIG[order.serviceType].label;
    // 🟢 Kirim WA NYATA — konfirmasi penerimaan order
    const waMsg =
      `${String.fromCodePoint(0x1F4E5)} *WashTrack — Pesanan Diterima!*\n\n` +
      `Halo ${order.customer}! ${String.fromCodePoint(0x1F60A)}\n` +
      `Pesanan laundry kamu telah kami terima.\n\n` +
      `${String.fromCodePoint(0x1F9FA)} ID Order: *${id}*\n` +
      `📌 Layanan: *${serviceLabel}*\n` +
      `${String.fromCodePoint(0x1F4E6)} Item: ${order.items}\n` +
      `${String.fromCodePoint(0x2696)}${String.fromCodePoint(0xFE0F)} Berat: ${order.weight} kg\n` +
      `${String.fromCodePoint(0x1F4B0)} Estimasi Biaya: Rp${price.toLocaleString('id')}\n` +
      (order.catatan ? `${String.fromCodePoint(0x1F4DD)} Catatan: ${order.catatan}\n` : '') +
      `\n${String.fromCodePoint(0x1F517)} Tautan Pelacakan:\n${trackingUrl}\n\n` +
      `${String.fromCodePoint(0x1F5BC)}${String.fromCodePoint(0xFE0F)} Tautan Gambar QR Code:\n${qrImageUrl}\n\n` +
      `Simpan QR Code tersebut untuk ditunjukkan saat pengambilan laundry. Kami akan update status via WashTrack. Pantau terus! ${String.fromCodePoint(0x1F514)}`;
    openWhatsApp(order.phone, waMsg);

    setNotifLog(n => [{ time, customer: order.customer, message: `${String.fromCodePoint(0x1F4E5)} Pesanan diterima. ID: ${id}`, status: 'terkirim' }, ...n]);
    showToast(`${String.fromCodePoint(0x1F4F2)} WhatsApp terbuka! Konfirmasi order ${id} siap dikirim`, 'success');
    setNewOrderModal(false);
    setNewOrder({ customer: '', phone: '', items: '', weight: '', catatan: '', serviceType: 'cuci_lipat' });
  }

  // ── Simulate QR scan (Fallback) ─────────────────────────────────
  function simulateScan() {
    setScanning(true);
    setTimeout(() => {
      const active = orders.filter(o => o.status !== 'selesai');
      const picked = active[Math.floor(Math.random() * active.length)];
      setScannedOrder(picked || null);
      setScanning(false);
      if (picked) {
        showToast(`Berhasil mendeteksi (Simulasi): ${picked.id}`, 'success');
      }
    }, 1500);
  }

  // ── No longer need simulateScan as we use real scanner ──

  const filteredOrders = filterStatus === 'semua' ? orders : orders.filter(o => o.status === filterStatus);

  // ══════════════════════════════════════════════════════════════════
  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-800 overflow-hidden font-sans">
      {/* ── Sidebar ────────────────────────────────────────────── */}
      <aside className={`fixed md:static z-40 top-0 bottom-0 left-0 w-64 flex-shrink-0 border-r border-slate-200 bg-white flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-5 border-b border-slate-200">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <span className="text-white font-bold text-sm">W</span>
          </div>
          <div>
            <p className="font-bold text-slate-800 text-sm">WashTrack</p>
            <p className="text-xs text-slate-500">Laundry Pak Heri</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {SIDEBAR_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => { setActivePage(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activePage === item.id
                  ? 'bg-cyan-50 text-cyan-700 border border-cyan-200 shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
              {item.id === 'orders' && aktif > 0 && (
                <span className="ml-auto text-xs bg-indigo-500 text-white px-1.5 py-0.5 rounded-full">{aktif}</span>
              )}
              {item.id === 'notif' && siapAmbil > 0 && (
                <span className="ml-auto text-xs bg-green-500 text-white px-1.5 py-0.5 rounded-full">{siapAmbil}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Subscription badge */}
        <div className="p-4">
          <div className="p-3 rounded-xl bg-cyan-50 border border-cyan-100">
            <p className="text-xs font-bold text-cyan-700 mb-0.5">✨ Paket Pro Aktif</p>
            <p className="text-xs text-slate-500">Rp100.000/bulan</p>
            <div className="mt-2 h-1.5 bg-cyan-200/50 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
            </div>
            <p className="text-xs text-cyan-600 font-medium mt-1">23 hari tersisa</p>
          </div>
        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* ── Main ───────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Topbar */}
        <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-slate-200 bg-white/80 backdrop-blur flex-shrink-0 z-20">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500">☰</button>
            <div>
              <h1 className="font-bold text-slate-800 text-sm md:text-base capitalize">
                {SIDEBAR_ITEMS.find(s => s.id === activePage)?.icon} {SIDEBAR_ITEMS.find(s => s.id === activePage)?.label}
              </h1>
              <p className="text-xs text-slate-500 font-medium">Senin, 23 Jun 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <button
              onClick={() => { setActivePage('orders'); setNewOrderModal(true); }}
              className="flex items-center gap-1.5 px-3 md:px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold text-xs md:text-sm shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-shadow"
            >
              <span>+</span> <span className="hidden sm:inline">Order Baru</span>
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-bold text-white shadow-sm">H</div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <AnimatePresence mode="wait">

            {/* ── DASHBOARD ────────────────────────────────────── */}
            {activePage === 'dashboard' && (
              <motion.div key="dashboard" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                  {[
                    { label: 'Order Aktif', value: aktif, icon: '🧺', color: 'from-indigo-500 to-purple-600', sub: 'sedang diproses' },
                    { label: 'Selesai Hari Ini', value: selesaiHari, icon: '🏁', color: 'from-green-500 to-emerald-600', sub: 'order' },
                    { label: 'Siap Diambil', value: siapAmbil, icon: '✅', color: 'from-cyan-500 to-blue-600', sub: 'tunggu pelanggan' },
                    { label: 'Pendapatan', value: `Rp${totalRevenue.toLocaleString('id')}`, icon: '💰', color: 'from-orange-500 to-pink-600', sub: 'hari ini' },
                  ].map(stat => (
                    <motion.div key={stat.label} whileHover={{ y: -3 }} className="p-4 md:p-5 rounded-2xl bg-white border border-slate-100 shadow-sm">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-xl mb-3`}>{stat.icon}</div>
                      <p className="text-xl md:text-2xl font-bold text-slate-800">{stat.value}</p>
                      <p className="text-xs font-semibold text-slate-500 mt-0.5">{stat.label}</p>
                      <p className="text-xs text-slate-400">{stat.sub}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Active orders quick view */}
                <div className="bg-white border border-slate-100 shadow-sm rounded-2xl overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                    <h3 className="font-bold text-slate-800 text-sm">Order Aktif Hari Ini</h3>
                    <button onClick={() => setActivePage('orders')} className="text-xs text-cyan-600 hover:text-cyan-700 font-medium">Lihat Semua →</button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {orders.filter(o => o.status !== 'selesai').slice(0, 4).map(order => {
                      const cfg = STATUS_CONFIG[order.status];
                      return (
                        <button
                          key={order.id}
                          onClick={() => { setSelectedOrder(order); setActivePage('orders'); }}
                          className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors text-left"
                        >
                          <span className="text-lg">{cfg.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-slate-800 truncate">{order.customer}</p>
                            <p className="text-xs text-slate-500">{order.id} · {order.items}</p>
                          </div>
                          <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${cfg.bg} ${cfg.color} ${cfg.border}`}>{cfg.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Recent notifs */}
                <div className="bg-white border border-slate-100 shadow-sm rounded-2xl overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                    <h3 className="font-bold text-slate-800 text-sm">📲 WA Terkirim Terakhir</h3>
                    <button onClick={() => setActivePage('notif')} className="text-xs text-green-600 hover:text-green-700 font-medium">Lihat Log →</button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {notifLog.slice(0, 3).map((n, i) => (
                      <div key={i} className="flex items-start gap-3 px-5 py-3">
                        <div className="w-7 h-7 rounded-full bg-green-50 flex items-center justify-center text-sm flex-shrink-0 mt-0.5">💬</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-slate-800">{n.customer}</p>
                          <p className="text-xs text-slate-500 truncate">{n.message}</p>
                        </div>
                        <span className="text-xs text-slate-400 flex-shrink-0">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── ORDERS ───────────────────────────────────────── */}
            {activePage === 'orders' && (
              <motion.div key="orders" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                {/* Filter tabs */}
                <div className="flex gap-2 flex-wrap">
                  {(['semua', ...STATUS_STEPS] as const).map(s => (
                    <button
                      key={s}
                      onClick={() => setFilterStatus(s)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        filterStatus === s ? 'bg-cyan-500 text-white shadow-sm shadow-cyan-500/20' : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {s === 'semua' ? 'Semua' : STATUS_CONFIG[s].label}
                      {s !== 'semua' && (
                        <span className="ml-1.5 opacity-70">{orders.filter(o => o.status === s).length}</span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Orders list */}
                <div className="space-y-2">
                  <AnimatePresence>
                    {filteredOrders.map(order => {
                      const cfg = STATUS_CONFIG[order.status];
                      const isSelected = selectedOrder?.id === order.id;
                      const isDemo = order.phone === '081218646184';
                      return (
                        <motion.div
                          key={order.id}
                          layout
                          initial={{ opacity: 0, scale: 0.97 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.97 }}
                          className={`rounded-2xl border transition-all cursor-pointer ${
                            isSelected
                              ? 'border-cyan-200 bg-cyan-50'
                              : isDemo
                              ? 'border-orange-200 bg-orange-50 shadow-sm shadow-orange-500/10'
                              : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'
                          }`}
                          onClick={() => setSelectedOrder(isSelected ? null : order)}
                        >
                          {isDemo && (
                            <div className="px-4 pt-3 pb-0 flex items-center gap-2">
                              <span className="animate-pulse text-xs">🔴</span>
                              <span className="text-xs font-bold text-orange-400">Demo Aktif — Nomor kamu sendiri! Klik untuk coba kirim WA nyata</span>
                            </div>
                          )}
                          <div className="flex items-center gap-3 p-4">
                            <div className="text-2xl">{cfg.icon}</div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <p className="font-bold text-slate-800 text-sm">{order.customer}</p>
                                <span className="text-xs text-slate-500">{order.id}</span>
                                {isDemo && <span className="text-xs px-1.5 py-0.5 rounded-full bg-orange-100 text-orange-600 font-bold">📱 {order.phone}</span>}
                              </div>
                              <p className="text-xs text-slate-500 truncate">{order.items} · {order.weight}kg · {order.serviceType ? SERVICE_CONFIG[order.serviceType].label : 'Cuci Lipat'} · Rp{order.price.toLocaleString('id')}</p>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${cfg.bg} ${cfg.color} ${cfg.border}`}>{cfg.label}</span>
                              <p className="text-xs text-slate-500 mt-1">Est. {order.estimasi}</p>
                            </div>
                          </div>

                          {/* Expanded detail */}
                          <AnimatePresence>
                            {isSelected && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden border-t border-slate-100"
                              >
                                <div className="p-4 space-y-4">
                                  {/* Progress bar */}
                                  <div>
                                    <div className="flex justify-between items-end mb-2">
                                      <p className="text-xs text-slate-500 font-medium">Progress Pengerjaan</p>
                                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${order.paymentStatus === 'paid' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse'}`}>
                                        {order.paymentStatus === 'paid' ? '✓ LUNAS' : '⏳ BELUM LUNAS'}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      {(() => {
                                        const steps = getStatusSteps(order.serviceType);
                                        const stepIdx = steps.indexOf(order.status);
                                        return steps.map((s, i) => {
                                          const done = i <= stepIdx;
                                          return (
                                            <div key={s} className="flex items-center flex-1">
                                              <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${done ? 'bg-gradient-to-br from-cyan-400 to-blue-500 text-white shadow-sm shadow-cyan-500/20' : 'bg-slate-100 text-slate-400'}`}>
                                                {done ? '✓' : i + 1}
                                              </div>
                                              {i < steps.length - 1 && (
                                                <div className={`flex-1 h-0.5 mx-0.5 ${i < stepIdx ? 'bg-gradient-to-r from-cyan-400 to-blue-500' : 'bg-slate-100'}`} />
                                              )}
                                            </div>
                                          );
                                        });
                                      })()}
                                    </div>
                                    <div className="flex justify-between mt-1">
                                      {getStatusSteps(order.serviceType).map(s => (
                                        <p key={s} className="text-[9px] text-slate-600 flex-1 text-center leading-tight">{STATUS_CONFIG[s].label}</p>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Info */}
                                  <div className="grid grid-cols-3 gap-2 text-xs">
                                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                                      <p className="text-slate-500">📞 WhatsApp</p>
                                      <p className="text-slate-800 font-bold mt-0.5">{order.phone}</p>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                                      <p className="text-slate-500">🧺 Layanan</p>
                                      <p className="text-slate-800 font-bold mt-0.5 truncate">{order.serviceType ? SERVICE_CONFIG[order.serviceType].label : 'Cuci Lipat'}</p>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                                      <p className="text-slate-500">⏰ Masuk</p>
                                      <p className="text-slate-800 font-bold mt-0.5">{order.createdAt}</p>
                                    </div>
                                    {order.catatan && (
                                      <div className="col-span-3 p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/15">
                                        <p className="text-amber-600 text-xs font-bold">📝 Catatan: {order.catatan}</p>
                                      </div>
                                    )}
                                    <div className="col-span-3 p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col items-center mt-2">
                                      <p className="text-slate-500 font-bold mb-3">Label QR Code (Bisa Dicetak)</p>
                                      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                                        <QRCodeSVG value={order.id} size={120} />
                                      </div>
                                      <p className="text-slate-400 text-xs mt-3 text-center">Tempelkan QR ini di plastik/tas laundry pelanggan</p>
                                    </div>
                                  </div>

                                  {/* Action */}
                                  <div className="flex flex-col gap-2">
                                    {order.paymentStatus === 'pending' && (
                                      <Link
                                        href={`/pay/${order.id}`}
                                        target="_blank"
                                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-cyan-200 bg-white hover:bg-cyan-50 text-cyan-600 font-bold text-sm transition-colors shadow-sm"
                                      >
                                        💳 Buka Link Pembayaran QRIS (Simulasi)
                                      </Link>
                                    )}
                                    {(() => {
                                      const { next, nextLabel } = getNextStatus(order.status, order.serviceType);
                                      if (next) {
                                        return (
                                          <button
                                            onClick={(e) => { e.stopPropagation(); advanceStatus(order.id); }}
                                            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold text-sm hover:opacity-90 transition-opacity shadow-md shadow-cyan-500/20"
                                          >
                                            {nextLabel} {STATUS_CONFIG[next].icon}
                                            {next === 'siap_ambil' && ' + Kirim WA'}
                                          </button>
                                        );
                                      }
                                      return (
                                        <div className="text-center py-2 text-sm text-slate-500">🏁 Order selesai</div>
                                      );
                                    })()}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {/* ── SCAN QR ──────────────────────────────────────── */}
            {activePage === 'scan' && (
              <motion.div key="scan" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-md mx-auto space-y-6">
                <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 text-center">
                  <h3 className="font-bold text-slate-800 mb-2">Scan QR Code Laundry</h3>
                  <p className="text-slate-500 text-sm mb-6">Arahkan kamera ke QR Code di tas/kantong laundry</p>

                  {/* Real QR Scanner Custom */}
                  <div className="relative w-full max-w-xs mx-auto mb-6 rounded-3xl overflow-hidden bg-slate-50 border-4 border-slate-100 shadow-inner">
                    <QRScannerCustom
                      onScan={(code: string) => {
                        if (code && !scannedOrder) {
                          const active = orders.filter(o => o.status !== 'selesai');
                          const found = active.find(o => o.id === code);
                          if (found) {
                            setScannedOrder(found);
                            showToast(`Berhasil mendeteksi: ${code}`, 'success');
                          } else {
                            showToast(`Order ${code} tidak ditemukan atau sudah selesai`, 'info');
                          }
                        }
                      }}
                    />
                  </div>

                  <button
                    onClick={simulateScan}
                    disabled={scanning}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold disabled:opacity-50 transition-opacity shadow-md shadow-cyan-500/20"
                  >
                    {scanning ? '⏳ Scanning...' : '📷 Gunakan Simulasi Scan'}
                  </button>
                </div>

                {/* Scanned result */}
                <AnimatePresence>
                  {scannedOrder && !scanning && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-white border border-slate-200 shadow-lg rounded-3xl p-6 space-y-4 text-left"
                    >
                      <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                        <p className="text-cyan-600 font-bold text-sm flex items-center gap-1.5">
                          <span>✅</span> Order Ditemukan: {scannedOrder.id}
                        </p>
                        <button
                          onClick={() => setScannedOrder(null)}
                          className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center text-xs font-bold transition-all"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        <div className="flex justify-between items-center bg-slate-50 px-3 py-2 rounded-xl">
                          <span className="text-slate-500 font-medium">Pelanggan</span>
                          <span className="text-slate-800 font-bold">{scannedOrder.customer} ({scannedOrder.phone})</span>
                        </div>
                        <div className="flex justify-between items-center bg-slate-50 px-3 py-2 rounded-xl">
                          <span className="text-slate-500 font-medium">Item</span>
                          <span className="text-slate-800 font-bold truncate max-w-[200px]">{scannedOrder.items}</span>
                        </div>
                        <div className="flex justify-between items-center bg-slate-50 px-3 py-2 rounded-xl">
                          <span className="text-slate-500 font-medium">Status Saat Ini</span>
                          <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] border ${STATUS_CONFIG[scannedOrder.status].bg} ${STATUS_CONFIG[scannedOrder.status].color} ${STATUS_CONFIG[scannedOrder.status].border}`}>
                            {STATUS_CONFIG[scannedOrder.status].icon} {STATUS_CONFIG[scannedOrder.status].label}
                          </span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <p className="text-slate-700 font-bold text-xs mb-3 text-left">Pilih Status Baru (Update Langkah):</p>
                        <div className="grid grid-cols-2 gap-2">
                          {getStatusSteps(scannedOrder.serviceType).map(step => {
                            const isCurrent = scannedOrder.status === step;
                            const cfg = STATUS_CONFIG[step];
                            return (
                              <button
                                key={step}
                                onClick={() => handleStatusSelect(scannedOrder.id, step)}
                                className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl text-xs font-bold border transition-all ${
                                  isCurrent
                                    ? 'bg-cyan-500 text-white border-cyan-500 shadow-md shadow-cyan-500/20 scale-[1.02]'
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 active:scale-[0.98]'
                                }`}
                              >
                                <span className="text-sm">{cfg.icon}</span>
                                <span className="truncate">{cfg.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* ── CUSTOMERS ────────────────────────────────────── */}
            {activePage === 'customers' && (
              <motion.div key="customers" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                {Array.from(new Map(orders.map(o => [o.phone, o])).values()).map(o => {
                  const customerOrders = orders.filter(ord => ord.phone === o.phone);
                  const totalSpend = customerOrders.reduce((a, x) => a + x.price, 0);
                  return (
                    <div key={o.phone} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 hover:border-slate-300 transition-colors shadow-sm">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-white flex-shrink-0">
                        {o.customer[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-800 text-sm">{o.customer}</p>
                        <p className="text-xs text-slate-500">{o.phone}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-sm font-bold text-slate-800">{customerOrders.length}x order</p>
                        <p className="text-xs text-cyan-600 font-medium">Rp{totalSpend.toLocaleString('id')}</p>
                      </div>
                      <a href={`https://api.whatsapp.com/send?phone=${toWANumber(o.phone)}`} target="_blank" rel="noopener noreferrer"
                        className="w-8 h-8 rounded-xl bg-green-500/15 flex items-center justify-center text-green-400 hover:bg-green-500/25 transition-colors text-sm"
                      >{String.fromCodePoint(0x1F4AC)}</a>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {/* ── NOTIFIKASI ───────────────────────────────────── */}
            {activePage === 'notif' && (
              <motion.div key="notif" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                <div className="p-4 rounded-2xl bg-green-500/5 border border-green-500/15">
                  <p className="text-green-400 font-semibold text-sm">💬 Semua notifikasi dikirim otomatis via WhatsApp Business API</p>
                  <p className="text-slate-400 text-xs mt-1">Tidak perlu ketik manual — WashTrack kirim otomatis saat status berubah</p>
                </div>
                <div className="space-y-2">
                  {notifLog.map((n, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm"
                    >
                      <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0 text-sm">💬</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-bold text-slate-800">{n.customer}</p>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-green-50 text-green-600 border border-green-200">✓ {n.status}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 font-medium">{n.message}</p>
                      </div>
                      <span className="text-xs text-slate-400 flex-shrink-0">{n.time}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ── REVENUE ──────────────────────────────────────── */}
            {activePage === 'revenue' && (
              <motion.div key="revenue" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Pendapatan Hari Ini', value: `Rp${totalRevenue.toLocaleString('id')}`, icon: '📅', color: 'from-green-500 to-emerald-600' },
                    { label: 'Total Transaksi', value: `${orders.length} order`, icon: '🧾', color: 'from-indigo-500 to-purple-600' },
                    { label: 'Rata-rata/Order', value: `Rp${Math.round(orders.reduce((a,o) => a + o.price, 0) / orders.length).toLocaleString('id')}`, icon: '📈', color: 'from-orange-500 to-pink-600' },
                  ].map(s => (
                    <div key={s.label} className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-xl mb-3`}>{s.icon}</div>
                      <p className="text-xl font-bold text-slate-800">{s.value}</p>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Revenue by order table */}
                <div className="bg-white border border-slate-100 shadow-sm rounded-2xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-100">
                    <h3 className="font-bold text-slate-800 text-sm">Rincian Transaksi</h3>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {orders.map(o => (
                      <div key={o.id} className="flex items-center gap-3 px-5 py-3">
                        <div className="text-lg">{STATUS_CONFIG[o.status].icon}</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-slate-800">{o.customer} <span className="text-slate-500 text-xs font-normal">#{o.id}</span></p>
                          <p className="text-xs text-slate-500">{o.weight}kg · {o.createdAt}</p>
                        </div>
                        <p className={`text-sm font-bold ${o.status === 'selesai' ? 'text-green-600' : 'text-slate-700'}`}>
                          Rp{o.price.toLocaleString('id')}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="px-5 py-4 border-t border-slate-100 flex justify-between items-center bg-slate-50">
                    <span className="text-sm text-slate-600 font-bold">Total</span>
                    <span className="text-lg font-bold text-slate-800">Rp{orders.reduce((a,o) => a + o.price, 0).toLocaleString('id')}</span>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>

      {/* ── New Order Modal ─────────────────────────────────────── */}
      <AnimatePresence>
        {newOrderModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" onClick={() => setNewOrderModal(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed z-50 inset-x-4 top-1/2 -translate-y-1/2 max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-slate-800">+ Order Baru</h3>
                <button onClick={() => setNewOrderModal(false)} className="text-slate-400 hover:text-slate-600 text-xl font-bold">×</button>
              </div>
              <form onSubmit={handleAddOrder} className="space-y-3">
                {(
                  [
                    { key: 'customer', label: 'Nama Pelanggan', placeholder: 'Contoh: Budi Santoso', type: 'text' },
                    { key: 'phone', label: 'No. WhatsApp', placeholder: '08xxxxxxxxxx', type: 'tel' },
                    { key: 'items', label: 'Item Laundry', placeholder: 'Baju 5 pcs, Celana 2', type: 'text' },
                    { key: 'weight', label: 'Berat (kg)', placeholder: '3.5', type: 'number' },
                    { key: 'catatan', label: 'Catatan (opsional)', placeholder: 'Jangan pakai pewangi...', type: 'text' },
                  ] as const
                ).map(field => (
                  <div key={field.key}>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={newOrder[field.key]}
                      onChange={e => setNewOrder(prev => ({ ...prev, [field.key]: e.target.value }))}
                      required={field.key !== 'catatan'}
                      step={field.key === 'weight' ? '0.5' : undefined}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:border-cyan-500/50 focus:bg-white focus:ring-2 focus:ring-cyan-500/10 transition-all"
                    />

                    {field.key === 'weight' && (
                      <div className="mt-3">
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Jenis Layanan</label>
                        <select
                          value={newOrder.serviceType}
                          onChange={e => setNewOrder(prev => ({ ...prev, serviceType: e.target.value as ServiceType }))}
                          className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white focus:ring-2 focus:ring-cyan-500/10 transition-all"
                        >
                          {(Object.keys(SERVICE_CONFIG) as ServiceType[]).map(key => (
                            <option key={key} value={key}>
                              {SERVICE_CONFIG[key].label} (Rp{SERVICE_CONFIG[key].pricePerKg.toLocaleString('id')}/kg)
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                ))}
                {newOrder.weight && (
                  <div className="px-3 py-2 rounded-xl bg-cyan-50 border border-cyan-100">
                    <p className="text-xs text-cyan-700 font-bold">
                      {String.fromCodePoint(0x1F4B0)} Estimasi: Rp{(parseFloat(newOrder.weight || '0') * SERVICE_CONFIG[newOrder.serviceType].pricePerKg).toLocaleString('id')} (Rp{SERVICE_CONFIG[newOrder.serviceType].pricePerKg.toLocaleString('id')}/kg - {SERVICE_CONFIG[newOrder.serviceType].label})
                    </p>
                  </div>
                )}
                <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold mt-2 shadow-md shadow-cyan-500/20">
                  ✅ Buat Order + Kirim WA Konfirmasi
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Toast ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 60, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 60, x: '-50%' }}
            className={`fixed bottom-6 left-1/2 z-50 px-5 py-3 rounded-2xl shadow-2xl border text-sm font-semibold flex items-center gap-2 max-w-xs ${
              toast.type === 'success'
                ? 'bg-green-50 border-green-200 text-green-700'
                : 'bg-cyan-50 border-cyan-200 text-cyan-700'
            }`}
          >
            {toast.type === 'success' ? '✅' : '🔄'} {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
