import { ClipboardCheck, CalendarClock, Star, BarChart3, BookOpen } from "lucide-react";
import { InfoCard } from "@/components/info-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";

const recentGrades = [
    { subject: "Matemáticas", grade: 9.5 },
    { subject: "Historia", grade: 8.0 },
    { subject: "Ciencias", grade: 9.2 },
    { subject: "Literatura", grade: 8.8 },
];

const upcomingTasks = [
    { title: "Ensayo de Literatura", subject: "Literatura", dueDate: "28 Oct", status: "Pendiente" },
    { title: "Proyecto de Física", subject: "Física", dueDate: "02 Nov", status: "Pendiente" },
    { title: "Examen de Química", subject: "Química", dueDate: "05 Nov", status: "Próximo" },
];

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">Panel del Estudiante</h1>
        <p className="text-muted-foreground">Bienvenido, Alex. Aquí tienes un resumen de tu actividad.</p>
       </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <InfoCard title="Tareas Pendientes" value="3" icon={ClipboardCheck} details="2 entregadas esta semana" />
        <InfoCard title="Próximo Examen" value="25 Oct" icon={CalendarClock} details="Matemáticas Avanzadas" />
        <InfoCard title="Promedio General" value="8.9" icon={Star} details="+0.2 desde el último período" />
        <InfoCard title="Asistencia" value="98%" icon={BarChart3} details="2 ausencias justificadas" />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Próximas Entregas y Exámenes</CardTitle>
            <CardDescription>Mantente al día con tus responsabilidades.</CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Actividad</TableHead>
                  <TableHead>Asignatura</TableHead>
                  <TableHead>Fecha Límite</TableHead>
                  <TableHead className="text-right">Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcomingTasks.map((task) => (
                  <TableRow key={task.title}>
                    <TableCell className="font-medium">{task.title}</TableCell>
                    <TableCell>{task.subject}</TableCell>
                    <TableCell>{task.dueDate}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className={task.status === 'Pendiente' ? "border-accent text-accent-foreground" : "border-primary/50"}>{task.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Calificaciones Recientes</CardTitle>
            <CardDescription>Tus últimas notas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentGrades.map((grade) => (
              <div key={grade.subject} className="flex items-center">
                <div className="flex-1">
                  <p className="font-medium">{grade.subject}</p>
                  <Progress value={grade.grade * 10} className="h-2 mt-1" />
                </div>
                <span className="ml-4 font-bold text-lg text-primary">{grade.grade.toFixed(1)}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
       <Card className="overflow-hidden">
        <div className="grid md:grid-cols-2">
            <div className="p-6">
                <CardHeader className="p-0 mb-4">
                    <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="w-6 h-6 text-primary"/>
                        <CardTitle>Continúa Aprendiendo</CardTitle>
                    </div>
                    <CardDescription>Tu última clase visitada. ¡No pierdas el ritmo!</CardDescription>
                </CardHeader>
                <h3 className="text-xl font-semibold">Introducción a la Biología Celular</h3>
                <p className="text-muted-foreground mt-2 mb-4">Lección 3: La Membrana Plasmática</p>
                <div className="flex items-center gap-2 mb-4">
                    <p className="text-sm">Progreso:</p>
                    <Progress value={60} className="w-40 h-2" />
                    <span className="text-sm font-medium">60%</span>
                </div>
            </div>
            <div className="hidden md:block">
                 <Image src="https://picsum.photos/600/400" data-ai-hint="science laboratory" alt="Laboratorio de ciencias" width={600} height={400} className="h-full w-full object-cover" />
            </div>
        </div>
      </Card>
    </div>
  );
}
