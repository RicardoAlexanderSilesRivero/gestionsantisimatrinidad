
"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Download, FileText, ChevronRight, Loader2 } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useRole } from "@/context/role-provider";
import { Badge } from "../ui/badge";

const subjects = [
    "Lenguaje",
    "Literatura",
    "Filosofía y Psicología",
    "Ciencias Sociales",
    "Matemáticas y Física",
    "Química y Biología",
];

const generateSubjectGrades = () => ({
    final: Math.floor(Math.random() * 31) + 70, // Grades between 70 and 100
    evaluations: [
        { id: Math.random(), name: "Examen", date: "2024-03-15", grade: Math.floor(Math.random() * 31) + 70, comments: "Excelente manejo de los conceptos.", file: "#" },
        { id: Math.random(), name: "Tarea", date: "2024-04-01", grade: Math.floor(Math.random() * 31) + 70, comments: "Buen trabajo, cuidar la prolijidad.", file: "#" },
        { id: Math.random(), name: "Presentación", date: "2024-04-20", grade: Math.floor(Math.random() * 31) + 70, comments: "Faltó profundizar en el último tema.", file: null },
    ]
});

const generateGradesData = () => ({
    student: {
        "1": subjects.reduce((acc, subject) => {
            acc[subject] = generateSubjectGrades();
            return acc;
        }, {} as Record<string, any>),
        "2": subjects.reduce((acc, subject) => {
             acc[subject] = generateSubjectGrades();
            return acc;
        }, {} as Record<string, any>),
         "3": subjects.reduce((acc, subject) => {
            acc[subject] = generateSubjectGrades();
           return acc;
       }, {} as Record<string, any>),
    }
});


const getGradeColor = (grade: number) => {
  if (grade >= 90) return "text-green-500";
  if (grade >= 80) return "text-blue-500";
  if (grade >= 70) return "text-yellow-500";
  return "text-red-500";
};

type GradesData = ReturnType<typeof generateGradesData>;

const calculateAverage = (subject: string, data: GradesData['student'], lastTrimester: number) => {
    const grades = [];
    for (let i = 1; i <= lastTrimester; i++) {
        const trimester = i.toString() as keyof typeof data;
        if(data[trimester][subject]?.final) {
            grades.push(data[trimester][subject].final);
        }
    }
    if (grades.length === 0) return null;
    const sum = grades.reduce((acc, grade) => acc + grade, 0);
    return Math.round(sum / grades.length);
}

export default function GradesView() {
  const { role } = useRole();
  const [selectedTrimester, setSelectedTrimester] = useState("2");
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [gradesData, setGradesData] = useState<GradesData | null>(null);

  useEffect(() => {
    // Generate data on client side only to avoid hydration errors
    setGradesData(generateGradesData());
    setSelectedSubject(subjects[0]);
  }, []);
  
  if (!gradesData) {
      return (
          <div className="flex items-center justify-center h-[calc(100vh-10rem)]">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
      );
  }

  const currentData = gradesData.student;
  const lastActiveTrimester = parseInt(selectedTrimester);

  const getHistoricGrades = (subject: string) => {
    const history = [];
    for (let i = 1; i <= 3; i++) {
        const trimester = i.toString() as keyof typeof currentData;
        if(currentData[trimester][subject]?.final && i <= lastActiveTrimester) {
            history.push({ trimester: `Trimestre ${i}`, grade: currentData[trimester][subject]?.final || 0 });
        }
    }
    return history;
  }
  
  const historicGrades = selectedSubject ? getHistoricGrades(selectedSubject) : [];
  
  const subjectAverages = subjects
      .map(subject => calculateAverage(subject, currentData, lastActiveTrimester))
      .filter((avg): avg is number => avg !== null);

  const totalAverage = subjectAverages.length > 0 
      ? Math.round(subjectAverages.reduce((sum, avg) => sum + avg, 0) / subjectAverages.length) 
      : null;


  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">Centro de Calificaciones</h1>
          <p className="text-muted-foreground">
            {role === 'teacher' ? 'Gestiona y publica las calificaciones de tus estudiantes.' : 'Consulta detallada de tu progreso académico.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
            <Select value={selectedTrimester} onValueChange={setSelectedTrimester}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Seleccionar Trimestre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1er Trimestre</SelectItem>
                <SelectItem value="2">2do Trimestre</SelectItem>
                <SelectItem value="3">3er Trimestre</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Descargar Libreta
            </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Calificaciones del Año</CardTitle>
              <CardDescription>Haz clic en una materia para ver el detalle. Actualmente viendo hasta el {selectedTrimester}er Trimestre.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Asignatura</TableHead>
                    <TableHead className="text-center hidden sm:table-cell">1er Trim.</TableHead>
                    <TableHead className="text-center hidden sm:table-cell">2do Trim.</TableHead>
                    <TableHead className="text-center hidden sm:table-cell">3er Trim.</TableHead>
                    <TableHead className="text-right">Promedio</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subjects.map((subject) => {
                    const average = calculateAverage(subject, currentData, lastActiveTrimester);
                    const trimester1Grade = lastActiveTrimester >= 1 ? currentData["1"][subject]?.final : null;
                    const trimester2Grade = lastActiveTrimester >= 2 ? currentData["2"][subject]?.final : null;
                    const trimester3Grade = lastActiveTrimester >= 3 ? currentData["3"][subject]?.final : null;

                    return (
                        <TableRow 
                            key={subject} 
                            onClick={() => setSelectedSubject(subject)}
                            className={`cursor-pointer hover:bg-muted/50 ${selectedSubject === subject ? 'bg-muted/50' : ''}`}
                        >
                          <TableCell className="font-medium">{subject}</TableCell>
                          <TableCell className={`text-center hidden sm:table-cell font-semibold ${getGradeColor(trimester1Grade ?? 0)}`}>{trimester1Grade ?? '-'}</TableCell>
                          <TableCell className={`text-center hidden sm:table-cell font-semibold ${getGradeColor(trimester2Grade ?? 0)}`}>{trimester2Grade ?? '-'}</TableCell>
                          <TableCell className={`text-center hidden sm:table-cell font-semibold ${getGradeColor(trimester3Grade ?? 0)}`}>{trimester3Grade ?? '-'}</TableCell>
                          <TableCell className={`text-right font-bold text-lg ${getGradeColor(average ?? 0)}`}>
                            {average ?? "N/A"}
                          </TableCell>
                           <TableCell className="text-right">
                              <ChevronRight className="h-5 w-5 text-muted-foreground"/>
                           </TableCell>
                        </TableRow>
                    )
                  })}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={4} className="font-bold text-base">Promedio Total</TableCell>
                    <TableCell className={`text-right font-extrabold text-xl ${getGradeColor(totalAverage ?? 0)}`}>
                      {totalAverage ?? "N/A"}
                    </TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{selectedSubject ?? "Seleccione una materia"}</CardTitle>
              <CardDescription>Detalle de evaluaciones y progreso anual.</CardDescription>
            </CardHeader>
            <CardContent>
                {selectedSubject && currentData[selectedTrimester as keyof typeof currentData]?.[selectedSubject] ? (
                <>
                <div className="mb-6">
                    {historicGrades.length > 1 && (
                        <>
                            <h4 className="font-semibold mb-2 text-sm">Gráfico de Progreso Anual</h4>
                            <div className="h-[200px] text-xs">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={historicGrades} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="trimester" tick={{fontSize: 10}}/>
                                        <YAxis domain={[0, 100]}/>
                                        <Tooltip contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))'}}/>
                                        <Legend wrapperStyle={{fontSize: '12px'}}/>
                                        <Line type="monotone" dataKey="grade" name="Nota Final" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }}/>
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </>
                    )}
                </div>
                <div>
                     <h4 className="font-semibold mb-3 text-sm">Desglose de Evaluaciones ({selectedTrimester}er Trim.)</h4>
                      <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
                        {currentData[selectedTrimester as keyof typeof currentData][selectedSubject].evaluations.map((ev: any, index: number) => (
                           <AccordionItem value={`item-${index}`} key={ev.id}>
                                <AccordionTrigger>
                                    <div className="flex justify-between items-center w-full pr-4">
                                        <span className="font-medium">{ev.name}</span>
                                        <Badge variant={ev.grade >= 70 ? "default" : "destructive"} className="font-bold">{ev.grade}</Badge>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="text-sm">
                                    <div className="px-1">
                                        <p className="mb-2"><strong className="font-medium">Fecha:</strong> {ev.date}</p>
                                        <p className="italic text-muted-foreground mb-3">"{ev.comments}"</p>
                                        {ev.file && (
                                            <Button variant="outline" size="sm">
                                                <FileText className="mr-2 h-4 w-4" />
                                                Ver Entrega
                                            </Button>
                                        )}
                                    </div>
                                </AccordionContent
                           </AccordionItem>
                        ))}
                    </Accordion>
                </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-48 text-muted-foreground text-center">
                    <p>{selectedSubject ? `No hay datos para ${selectedSubject} en este trimestre.` : "Seleccione una materia para ver los detalles."}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
