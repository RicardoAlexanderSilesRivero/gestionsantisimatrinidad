
"use client";

import { useState, useEffect, useMemo } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, FileText, Download, Award, TrendingUp, TrendingDown, ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

// --- Mock Data Generation ---
const subjects = [
    "Matemáticas", "Física", "Química", "Biología", "Ciencias Sociales",
    "Filosofía", "Inglés", "Artes Plásticas y Visuales", "Música", "Educación Física",
];

const generateTrimesterGrades = () => {
    return subjects.reduce((acc, subject) => {
        const randomFactor = Math.random();
        let grade;
        if (randomFactor < 0.1) grade = Math.floor(Math.random() * 20) + 31;
        else if (randomFactor < 0.3) grade = Math.floor(Math.random() * 24) + 51;
        else grade = Math.floor(Math.random() * 26) + 75;
        
        if (["Física", "Química"].includes(subject)) grade = Math.max(31, grade - 10);
        if (["Música", "Educación Física"].includes(subject)) grade = Math.min(100, grade + 10);
        
        acc[subject] = grade;
        return acc;
    }, {} as Record<string, number>);
};

const generateAllGrades = () => ({
    "1": generateTrimesterGrades(),
    "2": generateTrimesterGrades(),
    "3": generateTrimesterGrades(),
});
// --- End Mock Data ---


// --- Report Generation Logic ---
const getGeneralPerformanceMessage = (average: number, studentName: string): string => {
    if (average >= 75) {
        return `Estimado(a) ${studentName},\n\nLe extendemos el presente para felicitarle por su sobresaliente promedio general de **${average}**. Su dedicación y esfuerzo constante han resultado en un desempeño excepcional. Le animamos a seguir manteniendo este excelente nivel de compromiso académico, sirviendo de ejemplo para sus compañeros.`;
    }
    if (average >= 51) {
        return `Estimado(a) ${studentName},\n\nLe informamos que su promedio general actual es de **${average}**. Su rendimiento es satisfactorio y demuestra un buen nivel de esfuerzo. Sin embargo, lo invitamos a considerar este logro como una base para alcanzar un desempeño aún más alto. Le sugerimos identificar áreas en las que podría fortalecer sus conocimientos para mejorar sus resultados en el siguiente periodo.`;
    }
    return `Estimado(a) ${studentName},\n\nLe escribimos para expresarle nuestra profunda preocupación por su promedio general, el cual se sitúa en **${average}**. Este resultado es de suma gravedad y requiere de una acción inmediata. Es vital que se acerque de inmediato a sus profesores y a la Dirección Académica para establecer un plan de mejora que le ayude a revertir esta situación.`;
};

const getSubjectPerformanceMessage = (subject: string, grade: number): string | null => {
    if (grade >= 75) {
        return `Adicionalmente, le felicitamos por su excelente calificación en la materia de **${subject}**, con un puntaje de **${grade}**. Su dominio de los conceptos es notable. ¡Excelente trabajo!`;
    }
    if (grade < 51) {
        return `Finalmente, debemos informarle que su calificación en la materia de **${subject}** es de **${grade}**. Este resultado representa un riesgo de reprobación. Es imprescindible que dedique tiempo y esfuerzo adicional a esta asignatura y que se comunique con su profesor para recibir apoyo.`;
    }
    return null; 
};

// Component to render the report with bold tags
const FormattedReport = ({ text }: { text: string }) => {
    return (
        <div className="space-y-4">
            {text.split('\n\n').map((paragraph, pIndex) => (
                <p key={pIndex}>
                    {paragraph.split(/(\*\*.*?\*\*)/).map((part, i) => {
                        if (part.startsWith('**') && part.endsWith('**')) {
                            const grade = parseInt(part.replace(/\*\*/g, ''), 10);
                            let colorClass = "";
                            if (!isNaN(grade)) {
                                if (grade >= 75) colorClass = "text-green-500";
                                else if (grade < 51) colorClass = "text-red-500";
                            }
                            return <strong key={i} className={cn("font-bold", colorClass)}>{part.replace(/\*\*/g, '')}</strong>;
                        }
                        return <span key={i}>{part}</span>;
                    })}
                </p>
            ))}
        </div>
    );
};

interface TrimesterReportViewProps {
    trimester: "1" | "2" | "3";
}

export default function TrimesterReportView({ trimester }: TrimesterReportViewProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [allGrades, setAllGrades] = useState<Record<string, Record<string, number>> | null>(null);

    useEffect(() => {
        setTimeout(() => {
            setAllGrades(generateAllGrades());
            setIsLoading(false);
        }, 500);
    }, []);

    const reportData = useMemo(() => {
        if (!allGrades) return null;

        const studentName = "Alex Gómez";
        const trimesterGrades = allGrades[trimester];
        if (!trimesterGrades) return null;
        
        const gradesArray = Object.values(trimesterGrades);
        const average = Math.round(gradesArray.reduce((sum, grade) => sum + grade, 0) / gradesArray.length);

        const generalMessage = getGeneralPerformanceMessage(average, studentName);
        
        const bestSubject = Object.entries(trimesterGrades).reduce((max, entry) => entry[1] > max[1] ? entry : max);
        const worstSubject = Object.entries(trimesterGrades).reduce((min, entry) => entry[1] < min[1] ? entry : min);

        const subjectMessages: string[] = [];
        const bestSubjectMessage = getSubjectPerformanceMessage(bestSubject[0], bestSubject[1]);
        if (bestSubjectMessage) subjectMessages.push(bestSubjectMessage);

        if (worstSubject[0] !== bestSubject[0] && worstSubject[1] < 51) {
             const worstSubjectMessage = getSubjectPerformanceMessage(worstSubject[0], worstSubject[1]);
             if (worstSubjectMessage) subjectMessages.push(worstSubjectMessage);
        }

        const fullReport = [generalMessage, ...subjectMessages, "\nAtentamente,\n\nSantísima Trinidad"].join("\n\n");

        return {
            average,
            bestSubject,
            worstSubject,
            fullReport,
        };

    }, [allGrades, trimester]);

    const handleDownloadPdf = () => {
        if (!reportData || !allGrades) return;

        const doc = new jsPDF();
        const primaryColor = "#3CB371";
        const { fullReport } = reportData;

        // Logo
        const img = new Image();
        img.src = '/logo.png';
        img.onload = () => {
            doc.addImage(img, 'PNG', 14, 15, 20, 20);

            // Header
            doc.setFontSize(20);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(primaryColor);
            doc.text("INFORME DE RENDIMIENTO ACADÉMICO", doc.internal.pageSize.getWidth() / 2, 30, { align: "center" });

            // Sub-header info
            doc.setFontSize(10);
            doc.setFont("helvetica", "normal");
            doc.setTextColor("#000000");
            const headerY = 50;
            doc.text("Estudiante:", 14, headerY);
            doc.text("Alex Gómez", 40, headerY);
            doc.text("Curso:", 120, headerY);
            doc.text("6to 'B' de Secundaria", 140, headerY);
            doc.text("Fecha:", 14, headerY + 7);
            doc.text(new Date().toLocaleDateString('es-ES'), 40, headerY + 7);
            doc.text("Trimestre:", 120, headerY + 7);
            doc.text(`${trimester}er Trimestre`, 140, headerY + 7);

            doc.setLineWidth(0.5);
            doc.setDrawColor(primaryColor);
            doc.line(14, headerY + 14, doc.internal.pageSize.getWidth() - 14, headerY + 14);
            
            // Report Body
            doc.setFontSize(11);
            const reportText = fullReport.replace(/\*\*/g, ""); // Remove markdown for PDF
            const splitText = doc.splitTextToSize(reportText, 180);
            const textFinalY = headerY + 25 + (splitText.length * 5);
            doc.text(splitText, 14, headerY + 25);

            // Table
            const selectedTrimesterInt = parseInt(trimester);
            const calculateAverage = (subject: string, data: Record<string, Record<string, number>>, lastTrimester: number) => {
                const grades = [];
                for (let i = 1; i <= lastTrimester; i++) {
                    const t = i.toString();
                    if(data[t]?.[subject]) {
                        grades.push(data[t][subject]);
                    }
                }
                if (grades.length === 0) return null;
                return Math.round(grades.reduce((sum, grade) => sum + grade, 0) / grades.length);
            }

            const subjectAverages = subjects.map(s => calculateAverage(s, allGrades, selectedTrimesterInt)).filter(avg => avg !== null) as number[];
            const totalAverage = subjectAverages.length > 0 ? Math.round(subjectAverages.reduce((s, a) => s + a, 0) / subjectAverages.length) : null;
            
            const tableData = subjects.map(subject => {
                 const avg = calculateAverage(subject, allGrades, selectedTrimesterInt);
                return [
                    subject,
                    allGrades["1"]?.[subject]?.toString() ?? '',
                    selectedTrimesterInt >= 2 ? (allGrades["2"]?.[subject]?.toString() ?? '') : '',
                    selectedTrimesterInt >= 3 ? (allGrades["3"]?.[subject]?.toString() ?? '') : '',
                    avg?.toString() ?? 'N/A'
                ];
            });

             tableData.push([
                { content: 'Promedio Total', styles: { fontStyle: 'bold' } },
                '', '', '',
                { content: totalAverage?.toString() ?? "N/A", styles: { fontStyle: 'bold' } }
            ]);

            autoTable(doc, {
                startY: textFinalY + 5,
                head: [['Asignatura', '1er Trim.', '2do Trim.', '3er Trim.', 'Promedio']],
                body: tableData,
                theme: 'grid',
                headStyles: { fillColor: primaryColor, textColor: "#ffffff", fontStyle: 'bold' },
                styles: { cellPadding: 2.5, fontSize: 9 },
                didParseCell: function (data) {
                    if (data.section === 'body' && data.column.index >= 1) {
                         const grade = parseInt(data.cell.text[0], 10);
                         if (!isNaN(grade) && grade < 51) {
                             data.cell.styles.textColor = '#E53E3E'; // Red for failing
                         }
                    }
                }
            });

            doc.save(`informe-rendimiento-alex-gomez-trimestre-${trimester}.pdf`);
        }
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full">
                 <Card className="w-full max-w-4xl">
                    <CardContent className="flex items-center justify-center h-[40rem] text-muted-foreground">
                        <Loader2 className="h-6 w-6 animate-spin mr-2" />
                        Cargando datos del trimestre...
                    </CardContent>
                </Card>
            </div>
        );
    }
    
    if (!reportData) {
         return (
            <Card>
                <CardHeader>
                     <CardTitle>Informe no disponible</CardTitle>
                     <CardDescription>No hay datos disponibles para el trimestre seleccionado.</CardDescription>
                </CardHeader>
            </Card>
        );
    }

    const { average, bestSubject, worstSubject, fullReport } = reportData;

    return (
        <div className="space-y-6">
             <Link href="/dashboard/informe-rendimiento" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Volver al Centro de Informes
            </Link>
            <div className="grid lg:grid-cols-3 gap-6 items-start">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                                <div>
                                    <CardTitle>Informe de Rendimiento - {trimester}er Trimestre</CardTitle>
                                    <CardDescription>
                                        Informe generado automáticamente al finalizar el período.
                                    </CardDescription>
                                </div>
                            <div className="flex items-center gap-2">
                                    <Button onClick={handleDownloadPdf}>
                                        <Download className="mr-2 h-4 w-4" />
                                        Descargar PDF
                                    </Button>
                            </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="border rounded-lg min-h-[20rem] p-6 bg-secondary/50">
                                <div className="prose prose-sm max-w-none dark:prose-invert">
                                    <div className="flex items-start gap-4">
                                        <FileText className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                                        <FormattedReport text={fullReport} />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Resumen del Trimestre</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <Award className="w-6 h-6 text-primary"/>
                                    <span className="font-semibold">Promedio General</span>
                                </div>
                                <span className="font-bold text-2xl text-primary">{average}</span>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <TrendingUp className="w-6 h-6 text-green-500"/>
                                    <span className="font-semibold">Materia Destacada</span>
                                </div>
                                <div className="text-right">
                                    <span className="font-semibold">{bestSubject[0]}</span>
                                    <span className="text-sm text-green-500 font-bold block">{bestSubject[1]}</span>
                                </div>
                            </div>
                            {worstSubject[1] < 51 && (
                                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <TrendingDown className="w-6 h-6 text-red-500"/>
                                        <span className="font-semibold">Área a Reforzar</span>
                                    </div>
                                    <div className="text-right">
                                        <span className="font-semibold">{worstSubject[0]}</span>
                                        <span className="text-sm text-red-500 font-bold block">{worstSubject[1]}</span>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
