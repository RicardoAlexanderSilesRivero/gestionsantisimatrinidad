
import { Users, ClipboardList, MessageSquare, Calendar, ArrowRight, BookOpen, BookCopy } from "lucide-react";
import { InfoCard } from "@/components/info-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "../ui/button";
import Link from "next/link";
import { Badge } from "../ui/badge";

const recentAnnouncements = [
    { subject: "Matemáticas", message: "Publicadas las notas del último práctico.", time: "hace 1 hora", id: "matematicas" },
    { subject: "Física", message: "Recordatorio: Laboratorio la próxima semana.", time: "hace 5 horas", id: "fisica" },
    { subject: "Institucional", message: "Convocatoria a reunión de personal docente.", time: "hace 1 día", id: "institucional" },
];

const upcomingEvents = [
    { title: "Entrega de Calificaciones", date: "En 3 días", type: "task" },
    { title: "Jornada de Formación Docente", date: "En 1 semana", type: "event" },
];


export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Panel del Profesor</h1>
        <p className="text-muted-foreground">Bienvenido, Prof. Diaz. Aquí tiene un resumen de su actividad.</p>
       </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <InfoCard title="Estudiantes Totales" value="124" icon={Users} details="en 4 clases activas" />
        <InfoCard title="Materias Asignadas" value="5" icon={BookOpen} details="Secundaria" />
        <InfoCard title="Comunicados Enviados" value="12" icon={MessageSquare} details="Este trimestre" />
        <InfoCard title="Próximo Evento" value="Calificaciones" icon={Calendar} details="En 3 días" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Últimos Comunicados Enviados</CardTitle>
            <CardDescription>Un vistazo rápido a su actividad reciente.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
                {recentAnnouncements.map((item) => (
                    <Link href={`/dashboard/comunicados/${item.id}`} key={item.id}>
                        <div className="flex items-center gap-4 p-3 bg-secondary rounded-lg hover:bg-muted/80 transition-colors">
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold">{item.subject}</p>
                                    <p className="text-xs text-muted-foreground">{item.time}</p>
                                </div>
                                <p className="text-sm text-muted-foreground break-words">{item.message}</p>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground" />
                        </div>
                    </Link>
                ))}
            <Link href="/dashboard/comunicados" className="w-full">
                <Button variant="outline" className="w-full mt-4">Ir al centro de comunicados</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Agenda Próxima</CardTitle>
            <CardDescription>Sus próximos eventos y fechas importantes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.title} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div>
                  <p className="font-medium">{event.title}</p>
                </div>
                <Badge variant={event.type === 'event' ? 'default' : 'outline'}>{event.date}</Badge>
              </div>
            ))}
             <Link href="/dashboard/calendario" className="w-full">
                <Button className="w-full mt-4" variant="outline">Ver calendario completo</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
       <Card>
        <CardHeader>
            <CardTitle>Accesos Rápidos</CardTitle>
            <CardDescription>Herramientas principales para su gestión diaria.</CardDescription>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
             <Link href="/dashboard/mis-clases">
                <Button variant="outline" className="w-full h-24 flex flex-col gap-2">
                    <BookCopy className="w-8 h-8 text-primary"/>
                    <span className="text-base">Mis Clases</span>
                </Button>
            </Link>
            <Link href="/dashboard/calificaciones">
                <Button variant="outline" className="w-full h-24 flex flex-col gap-2">
                    <ClipboardList className="w-8 h-8 text-primary"/>
                    <span className="text-base">Gestionar Calificaciones</span>
                </Button>
            </Link>
            <Link href="/dashboard/asistencia">
                 <Button variant="outline" className="w-full h-24 flex flex-col gap-2">
                    <Users className="w-8 h-8 text-primary"/>
                    <span className="text-base">Registrar Asistencia</span>
                </Button>
            </Link>
            <Link href="/dashboard/informe-rendimiento">
                 <Button variant="outline" className="w-full h-24 flex flex-col gap-2">
                    <BookOpen className="w-8 h-8 text-primary"/>
                    <span className="text-base">Ver Informes</span>
                </Button>
            </Link>
        </CardContent>
      </Card>
    </div>
  );
}
