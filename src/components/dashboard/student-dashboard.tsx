import { Bell, CalendarClock, ClipboardCheck, ArrowRight, MessageSquare, BookOpen } from "lucide-react";
import { InfoCard } from "@/components/info-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "../ui/button";
import { GRADES_DATA } from "@/lib/mock-data";


const upcomingEvents = [
    { title: "Examen Trimestral", subject: "Matemáticas", date: "En 2 días", type: "exam" },
    { title: "Entrega Ensayo", subject: "Historia", date: "En 5 días", type: "task" },
    { title: "Feria de Ciencias", subject: "Institucional", date: "En 1 semana", type: "event" },
];

const newAnnouncements = [
    { channel: "Santísima Trinidad", message: "Recordatorio: Reunión general de padres el próximo viernes.", unread: 1, id: "institucional" },
    { channel: "Matemáticas", message: "No olviden la fecha límite para el práctico de geometría.", unread: 2, id: "matematicas" },
    { channel: "Química", message: "Recuerden traer sus batas de laboratorio para la práctica de mañana.", unread: 1, id: "quimica" },
]

export default function StudentDashboard() {
  const latestTrimester = "3";
  const grades = GRADES_DATA.student[latestTrimester];
  const gradesArray = Object.values(grades).map(g => g.final);
  const average = Math.round(gradesArray.reduce((sum, g) => sum + g, 0) / gradesArray.length);

  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">Panel del Estudiante</h1>
        <p className="text-muted-foreground">Bienvenido, Ricardo. Aquí tienes un resumen de tu actividad.</p>
       </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <InfoCard title="Promedio General" value={average.toString()} icon={ClipboardCheck} details="Trimestre actual" />
        <InfoCard title="Próximo Evento" value="Examen" icon={CalendarClock} details="Matemáticas, en 2 días" />
        <InfoCard title="Comunicados Nuevos" value="4" icon={Bell} details="En 3 canales" />
        <InfoCard title="Materias" value="11" icon={BookOpen} details="Canales de comunicación" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Comunicados Recientes</CardTitle>
            <CardDescription>Mantente informado sobre las últimas novedades.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {newAnnouncements.map((item) => (
                <Link href={`/dashboard/comunicados/${item.id}`} key={item.id}>
                    <div className="flex items-center gap-4 p-3 bg-secondary rounded-lg hover:bg-muted/80 transition-colors">
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center">
                                <p className="font-semibold">{item.channel}</p>
                                <Badge variant="default">{item.unread} Nuevo{item.unread > 1 && 's'}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground break-words">{item.message}</p>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                </Link>
            ))}
            <Link href="/dashboard/comunicados" className="w-full">
                <Button variant="outline" className="w-full mt-4">Ver todos los comunicados</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Próximos Eventos del Calendario</CardTitle>
            <CardDescription>Fechas importantes que no debes olvidar.</CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Evento</TableHead>
                  <TableHead>Asignatura</TableHead>
                  <TableHead className="text-right">Fecha</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcomingEvents.map((event) => (
                  <TableRow key={event.title}>
                    <TableCell className="font-medium">{event.title}</TableCell>
                    <TableCell>{event.subject}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={event.type === 'exam' ? 'destructive' : 'outline'}>{event.date}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Link href="/dashboard/calendario" className="w-full">
                <Button variant="outline" className="w-full mt-4">Ver calendario completo</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
