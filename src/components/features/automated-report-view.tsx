
"use client";

import { useState, useEffect, useMemo } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, FileText, Download, Award, TrendingUp, TrendingDown, ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { GRADES_DATA, subjects } from "@/lib/mock-data";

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
    if (!text) return null;
    return (
        <div className="space-y-4">
            {text.split('\n\n').map((paragraph, pIndex) => (
                <p key={pIndex} className="text-sm leading-relaxed">
                    {paragraph.split(/(\*\*.*?\*\*)/).map((part, i) => {
                        if (part.startsWith('**') && part.endsWith('**')) {
                            return <strong key={i} className="font-semibold text-primary">{part.replace(/\*\*/g, '')}</strong>;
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

type GradesData = typeof GRADES_DATA;

export default function TrimesterReportView({ trimester }: TrimesterReportViewProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [allGrades, setAllGrades] = useState<GradesData['student'] | null>(null);

    useEffect(() => {
        setTimeout(() => {
            setAllGrades(GRADES_DATA.student);
            setIsLoading(false);
        }, 500);
    }, []);

    const reportData = useMemo(() => {
        if (!allGrades) return null;

        const studentName = "Ricardo Siles";
        const trimesterGrades = allGrades[trimester];
        if (!trimesterGrades) return null;
        
        const gradesArray = Object.values(trimesterGrades).map(g => g.final);
        const average = Math.round(gradesArray.reduce((sum, grade) => sum + grade, 0) / gradesArray.length);

        const generalMessage = getGeneralPerformanceMessage(average, studentName);
        
        const subjectsWithGrades = Object.entries(trimesterGrades).map(([subject, data]) => ({ subject, grade: data.final }));

        const bestSubjectEntry = subjectsWithGrades.reduce((max, entry) => entry.grade > max.grade ? entry : max);
        const worstSubjectEntry = subjectsWithGrades.reduce((min, entry) => entry.grade < min.grade ? entry : min);

        const subjectMessages: string[] = [];
        const bestSubjectMessage = getSubjectPerformanceMessage(bestSubjectEntry.subject, bestSubjectEntry.grade);
        if (bestSubjectMessage) subjectMessages.push(bestSubjectMessage);

        if (worstSubjectEntry.subject !== bestSubjectEntry.subject && worstSubjectEntry.grade < 51) {
             const worstSubjectMessage = getSubjectPerformanceMessage(worstSubjectEntry.subject, worstSubjectEntry.grade);
             if (worstSubjectMessage) subjectMessages.push(worstSubjectMessage);
        }

        const fullReport = [generalMessage, ...subjectMessages, "\nAtentamente,\n\nDirección Académica"].join("\n\n");

        return {
            average,
            bestSubject: [bestSubjectEntry.subject, bestSubjectEntry.grade],
            worstSubject: [worstSubjectEntry.subject, worstSubjectEntry.grade],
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
            doc.text("Ricardo Siles", 40, headerY);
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
            doc.text(splitText, 14, headerY + 25);
            
            const textFinalY = doc.getTextDimensions(splitText).h + headerY + 25;

            // Table
            const trimesterGrades = allGrades[trimester];
            const tableData = subjects.map(subject => [
                subject,
                trimesterGrades?.[subject]?.final?.toString() ?? 'N/A'
            ]);
            
             tableData.push([
                { content: 'Promedio General', styles: { fontStyle: 'bold' } },
                { content: reportData.average.toString() ?? "N/A", styles: { fontStyle: 'bold' } }
            ]);

            autoTable(doc, {
                startY: textFinalY + 5,
                head: [['Asignatura', 'Calificación Final']],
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

            doc.save(`informe-rendimiento-ricardo-siles-trimestre-${trimester}.pdf`);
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
             <div className="space-y-6">
                <Link href="/dashboard/informe-rendimiento" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Volver al Centro de Informes
                </Link>
                <Card>
                    <CardHeader>
                        <CardTitle>Informe no disponible</CardTitle>
                        <CardDescription>No hay datos disponibles para el trimestre seleccionado.</CardDescription>
                    </CardHeader>
                </Card>
             </div>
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
                                <Button onClick={handleDownloadPdf}>
                                    <Download className="mr-2 h-4 w-4" />
                                    Descargar PDF
                                </Button>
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
