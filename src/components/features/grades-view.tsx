
"use client";

import { useState, useEffect } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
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
  TableFooter,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Download, ChevronRight, Loader2, Percent, BookOpen, Edit } from "lucide-react";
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
    "Matemáticas",
    "Física",
    "Química",
    "Biología",
    "Ciencias Sociales",
    "Filosofía",
    "Inglés",
    "Artes Plásticas y Visuales",
    "Música",
    "Educación Física",
];

const generateSubjectGrades = () => {
    const examsGrade = Math.floor(Math.random() * 31) + 70;
    const tasksGrade = Math.floor(Math.random() * 31) + 70;
    const attendancePercentage = Math.floor(Math.random() * 21) + 80; // 80-100%

    const finalGrade = Math.round((examsGrade * 0.5) + (tasksGrade * 0.4) + (attendancePercentage * 0.1));

    return {
        final: finalGrade,
        breakdown: {
            exams: { grade: examsGrade, comment: "Buen desempeño en evaluaciones sumativas." },
            tasks: { grade: tasksGrade, comment: "Entrega constante y de calidad." },
            attendance: { percentage: attendancePercentage, comment: "Participación activa y regular." },
        }
    };
};

const generateGradesData = () => {
    const data: Record<string, Record<string, any>> = {};
    for (let i = 1; i <= 3; i++) {
        data[i.toString()] = subjects.reduce((acc, subject) => {
            acc[subject] = generateSubjectGrades();
            return acc;
        }, {} as Record<string, any>);
    }
    return { student: data };
};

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
        if(data[trimester]?.[subject]?.final) {
            grades.push(data[trimester][subject].final);
        }
    }
    if (grades.length === 0) return null;
    const sum = grades.reduce((acc, grade) => acc + grade, 0);
    return Math.round(sum / grades.length);
}

export default function GradesView() {
  const { role } = useRole();
  const [selectedTrimester, setSelectedTrimester] = useState("3");
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [gradesData, setGradesData] = useState<GradesData | null>(null);

  useEffect(() => {
    // We are generating the data on the client side to avoid hydration errors
    const timeoutId = setTimeout(() => {
        setGradesData(generateGradesData());
        setSelectedSubject(subjects[0]);
    }, 500);

    return () => clearTimeout(timeoutId);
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
        if(currentData[trimester]?.[subject]?.final && i <= lastActiveTrimester) {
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

  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    const primaryColor = "#3CB371"; 

    // Logo
    const img = new Image();
    img.src = '/logo.jpg';
    img.onload = () => {
        doc.addImage(img, 'JPEG', 14, 15, 20, 20);

        // Header
        doc.setFontSize(22);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(primaryColor);
        doc.text("LIBRETA DE CALIFICACIONES", doc.internal.pageSize.getWidth() / 2, 30, { align: "center" });

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor("#000000");

        const headerY = 50;
        doc.text("Estudiante:", 14, headerY);
        doc.text("Ricardo Alexander Siles Rivero", 40, headerY);
        doc.text("Institución:", 14, headerY + 7);
        doc.text("Santísima Trinidad", 40, headerY + 7);

        doc.text("Curso:", 120, headerY);
        doc.text("6to 'B' de Secundaria", 140, headerY);
        doc.text("Gestión:", 120, headerY + 7);
        doc.text("2025", 140, headerY + 7);

        doc.setLineWidth(0.5);
        doc.setDrawColor(primaryColor);
        doc.line(14, headerY + 12, doc.internal.pageSize.getWidth() - 14, headerY + 12);
        
        // Table
        const tableData = subjects.map(subject => {
            const avg = calculateAverage(subject, currentData, lastActiveTrimester);
            return [
                subject,
                lastActiveTrimester >= 1 ? currentData["1"]?.[subject]?.final?.toString() ?? '' : '',
                lastActiveTrimester >= 2 ? currentData["2"]?.[subject]?.final?.toString() ?? '' : '',
                lastActiveTrimester >= 3 ? currentData["3"]?.[subject]?.final?.toString() ?? '' : '',
                avg?.toString() ?? 'N/A'
            ];
        });

        tableData.push([
            { content: 'Promedio Total', styles: { fontStyle: 'bold' } },
            '',
            '',
            '',
            { content: totalAverage?.toString() ?? "N/A", styles: { fontStyle: 'bold' } }
        ]);


        autoTable(doc, {
            startY: headerY + 20,
            head: [['Asignatura', '1er Trim.', '2do Trim.', '3er Trim.', 'Promedio']],
            body: tableData,
            theme: 'grid',
            headStyles: {
                fillColor: primaryColor,
                textColor: "#ffffff",
                fontStyle: 'bold'
            },
            styles: {
                cellPadding: 3,
                fontSize: 10
            },
            didParseCell: function (data) {
                if (data.section === 'body' && data.column.index === 4) {
                     const grade = parseInt(data.cell.text[0], 10);
                     if (!isNaN(grade)) {
                         if (grade < 70) data.cell.styles.textColor = '#E53E3E'; // Red for failing
                     }
                }
            }
        });

        // Footer
        const pageCount = (doc as any).internal.pages.length;
        for(let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor("#808080");
            const footerText = `Santísima Trinidad - Plataforma de Gestión Académica`;
            doc.text(footerText, doc.internal.pageSize.getWidth() / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });
        }

        doc.save(`libreta-calificaciones-ricardo-siles-${new Date().getFullYear()}.pdf`);
    }
  }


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
            <Button onClick={handleDownloadPdf}>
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
                    const trimester1Grade = lastActiveTrimester >= 1 ? currentData["1"]?.[subject]?.final : null;
                    const trimester2Grade = lastActiveTrimester >= 2 ? currentData["2"]?.[subject]?.final : null;
                    const trimester3Grade = lastActiveTrimester >= 3 ? currentData["3"]?.[subject]?.final : null;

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
                     <div className="space-y-4">
                        {(Object.keys(currentData[selectedTrimester as keyof typeof currentData][selectedSubject].breakdown) as Array<keyof typeof currentData[typeof selectedTrimester][string]['breakdown']>).map((key) => {
                            const item = currentData[selectedTrimester as keyof typeof currentData][selectedSubject].breakdown[key];
                            const isAttendance = key === 'attendance';
                            const value = isAttendance ? item.percentage : item.grade;
                            const Icon = isAttendance ? Percent : key === 'exams' ? Edit : BookOpen;
                            const title = isAttendance ? "Asistencia" : key === 'exams' ? "Exámenes" : "Tareas";

                            return (
                                <div key={key} className="flex items-start gap-4 p-3 bg-muted/50 rounded-lg">
                                    <div className="flex-shrink-0 bg-primary/10 text-primary p-2 rounded-full">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center">
                                            <p className="font-semibold">{title}</p>
                                            <Badge variant={value >= 70 ? "default" : "destructive"} className="font-bold text-base">
                                                {value}{isAttendance ? '%' : ''}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground italic mt-1">"{item.comment}"</p>
                                    </div>
                                </div>
                            )
                        })}
                     </div>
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
