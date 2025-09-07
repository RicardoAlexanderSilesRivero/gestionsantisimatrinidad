
"use client";

import { Bell } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRole, Role } from "@/context/role-provider";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function AppHeader() {
  const { role, setRole } = useRole();

  const userNames: { [key in Role]: {name: string, email: string} } = {
    student: { name: "Alex Gómez", email: "alex.gomez@email.com" },
    parent: { name: "Maria Rodriguez", email: "maria.r@email.com" },
    teacher: { name: "Prof. Carlos Diaz", email: "c.diaz@santísima-trinidad.edu" },
  };

  const currentUser = userNames[role];

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-primary text-primary-foreground px-4 md:px-6 sticky top-0 z-30">
      <div className="md:hidden">
        <SidebarTrigger className="text-primary-foreground hover:text-primary-foreground/90 hover:bg-white/20"/>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2 md:gap-4">
        <Select value={role} onValueChange={(value) => setRole(value as Role)}>
          <SelectTrigger className="w-[140px] md:w-[180px] bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground focus:ring-primary-foreground/50">
            <SelectValue placeholder="Seleccionar rol" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="student">Estudiante</SelectItem>
            <SelectItem value="parent">Padre/Madre</SelectItem>
            <SelectItem value="teacher">Profesor</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="ghost" size="icon" className="rounded-full relative text-primary-foreground hover:text-primary-foreground/90 hover:bg-white/20">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Notificaciones</span>
            <span className="absolute top-1 right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent/80"></span>
            </span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20">
              <Avatar className="h-9 w-9 border-2 border-primary-foreground/50">
                <AvatarImage src={`https://i.pravatar.cc/150?u=${currentUser.email}`} alt={currentUser.name} />
                <AvatarFallback>{currentUser.name.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{currentUser.name}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {currentUser.email}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Perfil</DropdownMenuItem>
            <DropdownMenuItem>Configuración</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Cerrar Sesión</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
