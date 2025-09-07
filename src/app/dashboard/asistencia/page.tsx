
"use client";

import { useState } from "react";
import { useRole } from "@/context/role-provider";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, CheckCircle, XCircle, Clock, UserCheck, BookOpen, Users, ChevronDown } from "lucide-react";
import { InfoCard } from "@/components/info-card";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

const MOCK_ABSENCES = [
  { date: "2024-08-12", subject: "Todas", status: "unjustified", trimester: "3", description: "Ausencia de día completo." },
  { date: "2024-08-05", subject: "Física", status: "justified", trimester: "3", description: "Cita médica." },
  { date: "2024-06-20", subject: "Química, Biología", status: "unjustified", trimester: "2", description: "Falta a últimas 2 horas." },
  { date: "2024-05-15", subject: "Todas", status: "unjustified", trimester: "2", description: "Ausencia de día completo." },
  { date: "2024-03-10", subject: "Matemáticas", status: "justified", trimester: "1", description: "Cita médica." },
];

const MOCK_STUDENTS_6B = [
    { id: "001", name: "Ricardo Alexander Siles Rivero" },
    { id: "002", name: "Ana Sofía Flores" },
    { id: "003", name: "Carlos Daniel Paredes" },
    { id: "004", name: "Valeria Rojas" },
    { id: "005", name: "Mateo Quispe" },
];

type AttendanceStatus = "presente" | "ausente" | "tarde";
type StudentAttendance = {
    [studentId: string]: {
        status: AttendanceStatus;
        justification?: string;
        isJustified?: boolean;
    };
};


const ParentStudentView = () => {
    const [selectedTrimester, setSelectedTrimester] = useState("3");

    const filteredAbsences = MOCK_ABSENCES.filter(
        (absence) => absence.trimester === selectedTrimester
    );

    const totalAbsences = filteredAbsences.length;
    const justified = filteredAbsences.filter(a => a.status === 'justified').length;
    const unjustified = totalAbsences - justified;

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                 <div>
                    <h1 className="text-3xl font-bold font-headline">Registro de Asistencia</h1>
                    <p className="text-muted-foreground">Consulta el historial de asistencias y ausencias.</p>
                </div>
                <Select value={selectedTrimester} onValueChange={setSelectedTrimester}>
                    <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder="Seleccionar Trimestre" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1">1er Trimestre</SelectItem>
                        <SelectItem value="2">2do Trimestre</SelectItem>
                        <SelectItem value="3">3er Trimestre</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
                <InfoCard title="Asistencia General" value="98%" icon={UserCheck} details="Porcentaje del trimestre" />
                <InfoCard title="Ausencias Justificadas" value={justified.toString()} icon={CheckCircle} details={`En el ${selectedTrimester}er Trimestre`} />
                <InfoCard title="Ausencias Injustificadas" value={unjustified.toString()} icon={XCircle} details={`En el ${selectedTrimester}er Trimestre`} />
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Detalle de Inasistencias</CardTitle>
                    <CardDescription>
                        Listado de todas las ausencias registradas en el trimestre seleccionado.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                        <TableRow>
                            <TableHead>Fecha</TableHead>
                            <TableHead>Materia(s)</TableHead>
                            <TableHead>Descripción</TableHead>
                            <TableHead className="text-right">Estado</TableHead>
                        </TableRow>
                        </TableHeader>
                        <TableBody>
                        {filteredAbsences.length > 0 ? (
                            filteredAbsences.map((absence) => (
                            <TableRow key={absence.date}>
                                <TableCell className="font-medium">{new Date(`${absence.date}T00:00:00Z`).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</TableCell>
                                <TableCell>{absence.subject}</TableCell>
                                <TableCell className="text-muted-foreground">{absence.description}</TableCell>
                                <TableCell className="text-right">
                                <Badge variant={absence.status === "justified" ? "secondary" : "destructive"}>
                                    {absence.status === "justified" ? "Justificada" : "Injustificada"}
                                </Badge>
                                </TableCell>
                            </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center h-24">
                                    No hay inasistencias registradas para este trimestre.
                                </TableCell>
                           </TableRow>
                        )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

const TeacherView = () => {
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
    const [selectedCourse, setSelectedCourse] = useState("6B");
    const [attendance, setAttendance] = useState<StudentAttendance>(() => {
        const initialState: StudentAttendance = {};
        MOCK_STUDENTS_6B.forEach(student => {
            initialState[student.id] = { status: "presente" };
        });
        return initialState;
    });

    const handleAttendanceChange = (studentId: string, status: AttendanceStatus) => {
        setAttendance(prev => ({
            ...prev,
            [studentId]: {
                ...prev[studentId],
                status: status,
            }
        }));
    };
    
    const handleJustificationChange = (studentId: string, value: string | boolean, field: 'justification' | 'isJustified') => {
         setAttendance(prev => ({
            ...prev,
            [studentId]: {
                ...prev[studentId],
                [field]: value
            }
        }));
    }
    
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Registrar Asistencia</h1>
                <p className="text-muted-foreground">Seleccione el curso y la fecha para tomar asistencia.</p>
            </div>
             <div className="grid md:grid-cols-3 gap-6 items-start">
                <div className="md:col-span-1 space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Seleccionar Curso</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Seleccionar Curso" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="6B">6to 'B' de Secundaria</SelectItem>
                                    <SelectItem value="5A">5to 'A' de Secundaria</SelectItem>
                                    <SelectItem value="4C">4to 'C' de Secundaria</SelectItem>
                                </SelectContent>
                            </Select>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle>Seleccionar Fecha</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0 flex justify-center">
                            <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={setSelectedDate}
                                disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                                initialFocus
                            />
                        </CardContent>
                    </Card>
                </div>
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Lista de Estudiantes - {selectedCourse}</CardTitle>
                            <CardDescription>
                                {selectedDate ? selectedDate.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : "Seleccione una fecha"}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Estudiante</TableHead>
                                            <TableHead className="text-center w-[100px]">Presente</TableHead>
                                            <TableHead className="text-center w-[100px]">Ausente</TableHead>
                                            <TableHead className="text-center w-[100px]">Tarde</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {MOCK_STUDENTS_6B.map((student) => {
                                            const studentAttendance = attendance[student.id];
                                            const showJustification = studentAttendance?.status === 'ausente' || studentAttendance?.status === 'tarde';
                                            
                                            return (
                                                <Collapsible asChild key={student.id} open={showJustification}>
                                                    <>
                                                        <TableRow>
                                                            <TableCell className="font-medium">{student.name}</TableCell>
                                                            <RadioGroup
                                                                className="contents"
                                                                value={studentAttendance?.status}
                                                                onValueChange={(value) => handleAttendanceChange(student.id, value as AttendanceStatus)}
                                                            >
                                                                <TableCell className="text-center">
                                                                    <RadioGroupItem value="presente" id={`presente-${student.id}`} />
                                                                </TableCell>
                                                                <TableCell className="text-center">
                                                                    <RadioGroupItem value="ausente" id={`ausente-${student.id}`} />
                                                                </TableCell>
                                                                <TableCell className="text-center">
                                                                    <RadioGroupItem value="tarde" id={`tarde-${student.id}`} />
                                                                </TableCell>
                                                            </RadioGroup>
                                                        </TableRow>
                                                        <CollapsibleContent asChild>
                                                            <tr className="bg-muted/50">
                                                                <td colSpan={4} className="p-0">
                                                                    <div className="p-4 space-y-3">
                                                                        <Label htmlFor={`justificacion-${student.id}`} className="font-semibold">
                                                                            Justificación para {studentAttendance?.status === 'ausente' ? 'Ausencia' : 'Retraso'}
                                                                        </Label>
                                                                        <Textarea 
                                                                            id={`justificacion-${student.id}`}
                                                                            placeholder={`Escriba el motivo de la ${studentAttendance?.status === 'ausente' ? 'ausencia' : 'llegada tarde'}...`}
                                                                            value={studentAttendance?.justification || ''}
                                                                            onChange={(e) => handleJustificationChange(student.id, e.target.value, 'justification')}
                                                                        />
                                                                        <div className="flex items-center space-x-2">
                                                                            <Checkbox 
                                                                                id={`justificada-${student.id}`}
                                                                                checked={studentAttendance?.isJustified || false}
                                                                                onCheckedChange={(checked) => handleJustificationChange(student.id, !!checked, 'isJustified')}
                                                                            />
                                                                            <label
                                                                                htmlFor={`justificada-${student.id}`}
                                                                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                Marcar como Justificada
                                                                            </label>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        </CollapsibleContent>
                                                    </>
                                                </Collapsible>
                                            )
                                        })}
                                    </TableBody>
                                </Table>
                                 <div className="flex justify-end mt-6">
                                    <Button>Guardar Asistencia</Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
             </div>
        </div>
    );
};


export default function AttendancePage() {
  const { role } = useRole();

  if (role === "teacher") {
    return <TeacherView />;
  }
  return <ParentStudentView />;
}

    