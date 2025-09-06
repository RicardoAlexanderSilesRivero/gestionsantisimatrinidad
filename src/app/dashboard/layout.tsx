import { RoleProvider } from '@/context/role-provider';
import DashboardLayoutComponent from '@/components/layout/dashboard-layout';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleProvider>
      <DashboardLayoutComponent>
        {children}
      </DashboardLayoutComponent>
    </RoleProvider>
  );
}
