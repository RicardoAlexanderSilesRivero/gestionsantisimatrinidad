"use client";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import AppSidebar from "@/components/layout/client-sidebar";
import AppHeader from "@/components/layout/header";

export default function DashboardLayoutComponent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
            <AppHeader />
            <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-secondary">
                {children}
            </main>
        </SidebarInset>
    </SidebarProvider>
  );
}
