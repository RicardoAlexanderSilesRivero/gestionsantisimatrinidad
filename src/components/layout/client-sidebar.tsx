"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Book,
  BookOpenCheck,
  Calendar,
  ClipboardCheck,
  Home,
  LogOut,
  MessageCircle,
  Users,
  Megaphone,
  BookCopy,
} from "lucide-react";
import Image from "next/image";
import { useRole } from "@/context/role-provider";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";

const studentNav = [
  { name: "Panel", href: "/dashboard", icon: Home },
  { name: "Calificaciones", href: "/dashboard/calificaciones", icon: ClipboardCheck },
  { name: "Calendario", href: "/dashboard/calendario", icon: Calendar },
  { name: "Comunicados", href: "/dashboard/comunicados", icon: Megaphone },
];

const teacherNav = [
  { name: "Panel", href: "/dashboard", icon: Home },
  { name: "Mis Clases", href: "/dashboard/mis-clases", icon: BookCopy },
  { name: "Calificaciones", href: "/dashboard/calificaciones", icon: ClipboardCheck },
  { name: "Asistencia", href: "/dashboard/asistencia", icon: Users },
  { name: "Calendario", href: "/dashboard/calendario", icon: Calendar },
  { name: "Comunicados", href: "/dashboard/comunicados", icon: Megaphone },
  { name: "Informes", href: "/dashboard/informe-rendimiento", icon: Book },
];

const parentNav = [
  { name: "Panel", href: "/dashboard", icon: Home },
  { name: "Calificaciones", href: "/dashboard/calificaciones", icon: ClipboardCheck },
  { name: "Asistencia", href: "/dashboard/asistencia", icon: Users },
  { name: "Calendario", href: "/dashboard/calendario", icon: Calendar },
  { name: "Comunicados", href: "/dashboard/comunicados", icon: Megaphone },
  { name: "Informes", href: "/dashboard/informe-rendimiento", icon: Book },
];

const navItems = {
  student: studentNav,
  teacher: teacherNav,
  parent: parentNav,
};

export default function AppSidebar() {
  const { role } = useRole();
  const pathname = usePathname();
  const currentNav = navItems[role] ?? studentNav;

  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <Link href="/dashboard" className="flex items-center gap-2 p-2" >
            <Image src="/logo.png" alt="Santísima Trinidad Logo" width={32} height={32} />
            <span className="text-xl font-semibold font-headline">Santísima Trinidad</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {currentNav.map((item) => (
            <SidebarMenuItem key={item.name}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href) && (item.href !== "/dashboard" || pathname === "/dashboard")}
                  tooltip={item.name}
                  asChild
                >
                  <div>
                    <item.icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="mt-auto border-t">
        <SidebarMenu>
            <SidebarMenuItem>
                <Link href="/">
                    <SidebarMenuButton tooltip="Cerrar Sesión" asChild>
                        <div>
                            <LogOut className="h-5 w-5" />
                            <span>Cerrar Sesión</span>
                        </div>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
