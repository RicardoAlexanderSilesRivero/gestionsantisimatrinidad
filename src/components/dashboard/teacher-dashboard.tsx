import { Users, ClipboardList, MessageSquare, BookOpenCheck } from "lucide-react";
import { InfoCard } from "@/components/info-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "../ui/button";

const pendingAssignments = [
    { title: "Ensayo sobre la Revolución Industrial", class: "Historia 10ºA", count: 5 },
    { title: "Reporte de Laboratorio: Ósmosis", class: "Biología 11ºB", count: 12 },
    { title: "Análisis Literario de 'Cien Años de Soledad'", class: "Literatura 11ºB", count: 8 },
];

const recentMessages = [
    { from: "Maria Rodriguez", subject: "Consulta sobre calificación de Alex", time: "hace 2 horas", avatar: "MR" },
    { from: "Juan Pérez", subject: "Justificación de ausencia de Sofia", time: "hace 5 horas", avatar: "JP" },
];


export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Panel del Profesor</h1>
        <p className="text-muted-foreground">Bienvenido, Prof. Diaz. Aquí tiene un resumen de sus clases.</p>
       </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <InfoCard title="Estudiantes Totales" value="124" icon={Users} details="en 4 clases activas" />
        <InfoCard title="Tareas por Calificar" value="25" icon={ClipboardList} details="5 son entregas tardías" />
        <InfoCard title="Mensajes sin Leer" value="2" icon={MessageSquare} details="de padres de familia" />
        <InfoCard title="Clase más Activa" value="Biología 11ºB" icon={BookOpenCheck} details="85% de participación" />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tareas Pendientes por Calificar</CardTitle>
            <CardDescription>Listado de asignaciones que requieren su atención.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
                {pendingAssignments.map((assignment) => (
                    <div key={assignment.title} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                        <div>
                            <p className="font-medium">{assignment.title}</p>
                            <p className="text-sm text-muted-foreground">{assignment.class}</p>
                        </div>
                        <div className="text-right">
                           <p className="text-lg font-bold text-primary">{assignment.count}</p>
                           <p className="text-xs text-muted-foreground">entregas</p>
                        </div>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Mensajes Recientes</CardTitle>
            <CardDescription>Últimos mensajes de padres y estudiantes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentMessages.map((msg) => (
              <div key={msg.from} className="flex items-start gap-4">
                <Avatar>
                  <AvatarImage src={`https://i.pravatar.cc/150?u=${msg.from}`} />
                  <AvatarFallback>{msg.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <p className="font-medium text-sm">{msg.from}</p>
                    <p className="text-xs text-muted-foreground">{msg.time}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{msg.subject}</p>
                </div>
              </div>
            ))}
             <Button className="w-full mt-4" variant="outline">Ver todos los mensajes</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
