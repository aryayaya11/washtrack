import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard Laundry — WashTrack',
  description: 'Panel manajemen laundry: kelola order, update status, kirim notifikasi WA otomatis, scan QR, dan pantau pendapatan.',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
