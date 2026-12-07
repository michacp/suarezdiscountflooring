import { AuthProvider } from '@/features/admin/context/AuthContext';
import AdminGuard from '@/features/admin/components/AdminGuard';

export const metadata = {
  title: 'Panel de Cotizaciones | Suarez Discount Flooring',
  robots: { index: false, follow: false },
};

export default function LeadsLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AdminGuard>{children}</AdminGuard>
    </AuthProvider>
  );
}