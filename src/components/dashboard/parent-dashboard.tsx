import { ClipboardCheck, CalendarClock, UserCheck, Bell, CheckCircle, XCircle } from "lucide-react";
import { InfoCard } from "@/components/info-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const childsGrades = [
    { subject: "Matemáticas", grade: 9.5 },
    { subject: "Historia", grade: 8.0 },
    { subject: "Ciencias", grade: 9.2 },
    { subject: "Literatura", grade: 8.8 },
];

const attendance = [
    { date: "2024-10-21", status: "Presente" },
    { date: "2024-10-20", status: "Presente" },
    { date: "2024-10-19", status: "Ausente (Justificada)" },
    { date: "2024-10-18", status: "Presente" },
];

export default function ParentDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Panel de Padre/Madre</h1>
        <p className="text-muted-foreground">Bienvenida, Maria. Resumen del progreso de Alex Gómez.</p>
       </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <InfoCard title="Promedio General" value="8.9" icon={ClipboardCheck} details="Rendimiento del período actual" />
        <InfoCard title="Próximo Examen" value="25 Oct" icon={CalendarClock} details="Matemáticas Avanzadas" />
        <InfoCard title="Asistencia General" value="98%" icon={UserCheck} details="2 ausencias justificadas" />
        <InfoCard title="Anuncios Nuevos" value="2" icon={Bell} details="Reunión de padres próxima" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Calificaciones Recientes de Alex</CardTitle>
            <CardDescription>Resumen de las últimas notas.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asignatura</TableHead>
                  <TableHead className="text-right">Nota</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {childsGrades.map((grade) => (
                  <TableRow key={grade.subject}>
                    <TableCell className="font-medium">{grade.subject}</TableCell>
                    <TableCell className="text-right font-bold text-lg text-primary">{grade.grade.toFixed(1)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Registro de Asistencia</CardTitle>
            <CardDescription>Últimos registros de asistencia de Alex.</CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead className="text-right">Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendance.map((att) => (
                  <TableRow key={att.date}>
                    <TableCell>{att.date}</TableCell>
                    <TableCell className="text-right">
                       <span className={`flex items-center justify-end gap-2 ${att.status === 'Presente' ? 'text-green-600' : 'text-orange-500'}`}>
                         {att.status === 'Presente' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4"/>}
                         {att.status}
                       </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
