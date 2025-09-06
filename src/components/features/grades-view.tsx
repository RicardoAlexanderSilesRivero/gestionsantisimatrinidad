
"use client";

import { useState, useEffect } from "react";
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
    final: parseFloat((Math.random() * 3 + 7).toFixed(1)),
    evaluations: [
        { id: Math.random(), name: "Examen", date: "2024-03-15", grade: parseFloat((Math.random() * 3 + 7).toFixed(1)), comments: "Excelente manejo de los conceptos.", file: "#" },
        { id: Math.random(), name: "Tarea", date: "2024-04-01", grade: parseFloat((Math.random() * 3 + 7).toFixed(1)), comments: "Buen trabajo, cuidar la prolijidad.", file: "#" },
        { id: Math.random(), name: "Presentación", date: "2024-04-20", grade: parseFloat((Math.random() * 3 + 7).toFixed(1)), comments: "Faltó profundizar en el último tema.", file: null },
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
         "3": {}
    }
});


const getGradeColor = (grade: number) => {
  if (grade >= 9) return "text-green-500";
  if (grade >= 7) return "text-blue-500";
  if (grade >= 5) return "text-orange-500";
  return "text-red-500";
};

type GradesData = ReturnType<typeof generateGradesData>;

const calculateAverage = (subject: string, data: GradesData['student']) => {
    const grades = [];
    if(data["1"][subject]?.final) grades.push(data["1"][subject].final);
    if(data["2"][subject]?.final) grades.push(data["2"][subject].final);
    if (grades.length === 0) return null;
    const sum = grades.reduce((acc, grade) => acc + grade, 0);
    return parseFloat((sum / grades.length).toFixed(1));
}

export default function GradesView() {
  const { role } = useRole();
  const [selectedTrimester, setSelectedTrimester] = useState("2");
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [gradesData, setGradesData] = useState<GradesData | null>(null);

  useEffect(() => {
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
  const historicGrades = subjects.map(subject => {
      const history = [];
      if(currentData["1"][subject]) history.push({ trimester: "Trimestre 1", grade: currentData["1"][subject]?.final || 0 });
      if(currentData["2"][subject]) history.push({ trimester: "Trimestre 2", grade: currentData["2"][subject]?.final || 0 });
      return { subject, history };
  }).find(s => s.subject === selectedSubject)?.history || [];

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
                <SelectItem value="3" disabled>3er Trimestre</SelectItem>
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
              <CardTitle>Calificaciones del {selectedTrimester}er Trimestre</CardTitle>
              <CardDescription>Haz clic en una materia para ver el detalle de evaluaciones y el progreso.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Asignatura</TableHead>
                    <TableHead className="text-center hidden sm:table-cell">1er Trim.</TableHead>
                    <TableHead className="text-center hidden sm:table-cell">2do Trim.</TableHead>
                    <TableHead className="text-right">Promedio General</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subjects.map((subject) => {
                    const average = calculateAverage(subject, currentData);
                    return (
                        <TableRow 
                            key={subject} 
                            onClick={() => setSelectedSubject(subject)}
                            className={`cursor-pointer hover:bg-muted/50 ${selectedSubject === subject ? 'bg-muted/50' : ''}`}
                        >
                          <TableCell className="font-medium">{subject}</TableCell>
                          <TableCell className={`text-center hidden sm:table-cell font-semibold ${getGradeColor(currentData["1"][subject]?.final)}`}>{currentData["1"][subject]?.final.toFixed(1) ?? '-'}</TableCell>
                          <TableCell className={`text-center hidden sm:table-cell font-semibold ${getGradeColor(currentData["2"][subject]?.final)}`}>{currentData["2"][subject]?.final.toFixed(1) ?? '-'}</TableCell>
                          <TableCell className={`text-right font-bold text-lg ${getGradeColor(average ?? 0)}`}>
                            {average?.toFixed(1) ?? "N/A"}
                          </TableCell>
                           <TableCell className="text-right">
                              <ChevronRight className="h-5 w-5 text-muted-foreground"/>
                           </TableCell>
                        </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{selectedSubject ?? "Seleccione una materia"}</CardTitle>
              <CardDescription>Detalle de evaluaciones y progreso.</CardDescription>
            </CardHeader>
            <CardContent>
                {selectedSubject && currentData[selectedTrimester as keyof typeof currentData][selectedSubject] ? (
                <>
                <div className="mb-6">
                    <h4 className="font-semibold mb-2 text-sm">Gráfico de Progreso</h4>
                     <div className="h-[200px] text-xs">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={historicGrades} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="trimester" />
                                <YAxis domain={[1, 10]}/>
                                <Tooltip contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))'}}/>
                                <Legend />
                                <Line type="monotone" dataKey="grade" name="Nota Final" stroke="hsl(var(--primary))" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div>
                     <h4 className="font-semibold mb-3 text-sm">Desglose de Evaluaciones ({selectedTrimester}er Trim.)</h4>
                      <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
                        {currentData[selectedTrimester as keyof typeof currentData][selectedSubject].evaluations.map((ev: any, index: number) => (
                           <AccordionItem value={`item-${index}`} key={ev.id}>
                                <AccordionTrigger>
                                    <div className="flex justify-between items-center w-full pr-4">
                                        <span className="font-medium">{ev.name}</span>
                                        <Badge variant={ev.grade >= 7 ? "default" : "destructive"} className="font-bold">{ev.grade.toFixed(1)}</Badge>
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
                                </AccordionContent>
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

    