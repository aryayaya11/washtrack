// ── Shared Types & Data ─────────────────────────────────────────────
// Single source of truth for order data, types, and configuration.
// Used by both /dashboard and /pay/[id] pages.

export type OrderStatus = 'diterima' | 'dicuci' | 'dikeringkan' | 'disetrika' | 'siap_ambil' | 'selesai';
export type ServiceType = 'cuci_setrika' | 'cuci_lipat' | 'setrika' | 'cuci';

export interface Order {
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

export const SERVICE_CONFIG: Record<ServiceType, { label: string; pricePerKg: number }> = {
  cuci_setrika: { label: 'Cuci Setrika', pricePerKg: 6000 },
  cuci_lipat:   { label: 'Cuci Lipat',   pricePerKg: 5000 },
  setrika:      { label: 'Setrika Saja',  pricePerKg: 3500 },
  cuci:         { label: 'Cuci Saja',     pricePerKg: 4000 },
};

export const STATUS_CONFIG: Record<OrderStatus, { label: string; icon: string; color: string; bg: string; border: string }> = {
  diterima:    { label: 'Diterima',    icon: '📥', color: 'text-slate-600', bg: 'bg-slate-100',   border: 'border-slate-200' },
  dicuci:      { label: 'Dicuci',      icon: '🫧', color: 'text-blue-600',  bg: 'bg-blue-50',   border: 'border-blue-200' },
  dikeringkan: { label: 'Dikeringkan', icon: '💨', color: 'text-orange-600',bg: 'bg-orange-50', border: 'border-orange-200' },
  disetrika:   { label: 'Disetrika',   icon: '👔', color: 'text-violet-600',bg: 'bg-violet-50', border: 'border-violet-200' },
  siap_ambil:  { label: 'Siap Ambil',  icon: '✅', color: 'text-green-600', bg: 'bg-green-50',  border: 'border-green-200' },
  selesai:     { label: 'Selesai',     icon: '🏁', color: 'text-slate-500', bg: 'bg-slate-50',  border: 'border-slate-200' },
};

// Prices are calculated correctly: weight * pricePerKg
// WT-003: 2kg * 6000 (cuci_setrika) = 12000
// WT-005: 4kg * 5000 (cuci_lipat) = 20000
export const INITIAL_ORDERS: Order[] = [
  { id: 'WT-001', qr: '🔲', customer: 'Budi Santoso', phone: '081234567890', items: 'Baju, Celana, Kaos', weight: 3.5, price: 17500, status: 'dicuci', paymentStatus: 'paid', createdAt: '08:30', estimasi: '14:00', catatan: 'Jangan pakai pewangi', serviceType: 'cuci_lipat' },
  { id: 'WT-002', qr: '🔲', customer: 'Rina Dewi', phone: '082198765432', items: 'Baju + Seprai', weight: 5, price: 25000, status: 'dikeringkan', paymentStatus: 'paid', createdAt: '09:15', estimasi: '15:30', catatan: '', serviceType: 'cuci_lipat' },
  { id: 'WT-003', qr: '🔲', customer: 'Kamu (Demo)', phone: '081218646184', items: 'Jas, Kemeja', weight: 2, price: 12000, status: 'disetrika', paymentStatus: 'paid', createdAt: '10:00', estimasi: '13:00', catatan: 'Demo WashTrack — nomormu sendiri!', serviceType: 'cuci_setrika' },
  { id: 'WT-004', qr: '🔲', customer: 'Siti Lestari', phone: '081345678901', items: 'Baju 4 pcs', weight: 2.5, price: 12500, status: 'siap_ambil', paymentStatus: 'paid', createdAt: '07:00', estimasi: '12:00', catatan: '', serviceType: 'cuci_lipat' },
  { id: 'WT-005', qr: '🔲', customer: 'Dian Rahma', phone: '082234567801', items: 'Bed cover, Bantal', weight: 4, price: 20000, status: 'diterima', paymentStatus: 'pending', createdAt: '11:30', estimasi: '17:00', catatan: 'Cover anak', serviceType: 'cuci_lipat' },
  { id: 'WT-006', qr: '🔲', customer: 'Hendra Wijaya', phone: '081567890123', items: 'Baju 7 pcs, Celana 2', weight: 4.5, price: 22500, status: 'selesai', paymentStatus: 'paid', createdAt: '06:00', estimasi: '10:00', catatan: '', serviceType: 'cuci_lipat' },
];

export const STORAGE_KEY = 'washtrack_orders';

export function getStatusSteps(serviceType: ServiceType): OrderStatus[] {
  if (serviceType === 'setrika') {
    return ['diterima', 'disetrika', 'siap_ambil', 'selesai'];
  }
  if (serviceType === 'cuci' || serviceType === 'cuci_lipat') {
    return ['diterima', 'dicuci', 'dikeringkan', 'siap_ambil', 'selesai'];
  }
  return ['diterima', 'dicuci', 'dikeringkan', 'disetrika', 'siap_ambil', 'selesai'];
}

export function getNextStatus(currentStatus: OrderStatus, serviceType: ServiceType): { next: OrderStatus | null; nextLabel: string } {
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

/** Generate the next unique order ID based on existing orders */
export function generateOrderId(orders: Order[]): string {
  let maxNum = 0;
  for (const o of orders) {
    const match = o.id.match(/^WT-(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxNum) maxNum = num;
    }
  }
  return `WT-${String(maxNum + 1).padStart(3, '0')}`;
}

/** Format phone number to Indonesian international format for WhatsApp */
export function toWANumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  if (digits.startsWith('62')) return digits;
  return '62' + digits;
}

export function openWhatsApp(phone: string, message: string) {
  const num = toWANumber(phone);
  const url = `https://api.whatsapp.com/send?phone=${num}&text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

/** Load orders from localStorage, falling back to INITIAL_ORDERS */
export function loadOrders(): Order[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved) as Order[];
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ORDERS));
  return INITIAL_ORDERS;
}

/** Save orders to localStorage */
export function saveOrders(orders: Order[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}
