
"use client";

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Loader2,
  FileText,
  Download,
  ArrowLeft,
  Sparkles,
  BarChart,
} from 'lucide-react';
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

// Component to render the report with bold tags and newlines
const FormattedReport = ({ text }: { text: string }) => {
    if (!text) return null;
    // Replace markdown-style bold with <strong> and newlines with <p>
    const paragraphs = text.split('\n\n').map((paragraph, pIndex) => {
        const parts = paragraph.split(/(\*\*.*?\*\*)/).map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={i} className="font-semibold text-primary">{part.replace(/\*\*/g, '')}</strong>;
            }
            return <span key={i}>{part.replace(/\n/g, '')}</span>;
        });
        return <p key={pIndex} className="text-sm leading-relaxed">{parts}</p>;
    });

    return <div className="space-y-4">{paragraphs}</div>;
};


const MOCK_GRADES_DATA = {
    "1": { "Matemáticas": 80, "Física": 55, "Química": 68, "Biología": 85, "Ciencias Sociales": 88, "Filosofía": 90, "Inglés": 92, "Artes Plásticas y Visuales": 80, "Música": 85, "Educación Física": 95 },
    "2": { "Matemáticas": 75, "Física": 60, "Química": 72, "Biología": 82, "Ciencias Sociales": 90, "Filosofía": 85, "Inglés": 93, "Artes Plásticas y Visuales": 82, "Música": 88, "Educación Física": 96 },
    "3": { "Matemáticas": 85, "Física": 65, "Química": 75, "Biología": 88, "Ciencias Sociales": 92, "Filosofía": 88, "Inglés": 95, "Artes Plásticas y Visuales": 85, "Música": 90, "Educación Física": 98 }
};

export default function AnnualReportPage() {
    const [isLoading, setIsLoading] = useState(false);
    
    const annualData = useMemo(() => {
        const subjects = Object.keys(MOCK_GRADES_DATA["1"]);
        const annualAverages: Record<string, number> = {};

        subjects.forEach(subject => {
            const grade1 = MOCK_GRADES_DATA["1"][subject] || 0;
            const grade2 = MOCK_GRADES_DATA["2"][subject] || 0;
            const grade3 = MOCK_GRADES_DATA["3"][subject] || 0;
            annualAverages[subject] = Math.round((grade1 + grade2 + grade3) / 3);
        });

        const overallAverage = Math.round(Object.values(annualAverages).reduce((sum, avg) => sum + avg, 0) / subjects.length);
        
        const outstandingSubjects = Object.entries(annualAverages).filter(([,avg]) => avg >= 70);
        const improvementSubjects = Object.entries(annualAverages).filter(([,avg]) => avg < 70);
        const bestSubject = Object.entries(annualAverages).reduce((max, entry) => entry[1] > max[1] ? entry : max);


        // GENERATE REPORT TEXT
        const studentName = "Ricardo Siles";
        const course = "6to 'B' de Secundaria";
        const currentYear = new Date().getFullYear();

        let report = `INFORME FINAL DEL AÑO ESCOLAR ${currentYear}\n\n`;
        report += `**Nombre del Estudiante:** ${studentName}\n`;
        report += `**Curso:** ${course}\n`;
        report += `**Promedio General Anual:** ${overallAverage}\n\n`;
        report += `**Resumen Anual de Rendimiento**\nLe extendemos el presente con el propósito de entregarle un análisis exhaustivo de su desempeño académico a lo largo de este ciclo escolar. Este documento ha sido elaborado para ofrecerle una visión completa de su progreso, destacando sus logros y señalando áreas clave de oportunidad para su futuro desarrollo educativo. La información aquí contenida es el resultado de un año de esfuerzo, dedicación y crecimiento.\n\n`;
        report += `**Desempeño por Asignatura**\nA continuación, se presenta un análisis pormenorizado de los resultados obtenidos en cada una de sus asignaturas, con base en el promedio final anual.\n\n`;

        if (outstandingSubjects.length > 0) {
            report += `**Áreas de Desempeño Sobresaliente y Destacado**\n`;
            outstandingSubjects.forEach(([subject, grade]) => {
                 if (grade >= 85) {
                    report += `**${subject}**: Con un promedio final de **${grade}**, usted ha demostrado un dominio sobresaliente y un profundo conocimiento de los conceptos. Su consistencia a lo largo de los trimestres en esta asignatura es un testimonio de su disciplina académica y su compromiso con la excelencia. Este rendimiento es un ejemplo para sus compañeros.\n\n`;
                } else {
                    report += `**${subject}**: Su rendimiento en **${subject}** ha sido excepcional, logrando un promedio final de **${grade}**. Ha demostrado una gran capacidad para aplicar la teoría a la práctica y un claro interés en la materia. Su desempeño en esta área es digno de reconocimiento.\n\n`;
                }
            });
        }
        
        if (improvementSubjects.length > 0) {
            report += `**Áreas de Oportunidad y Mejora**\n`;
            improvementSubjects.forEach(([subject, grade]) => {
                if (grade >= 51) {
                    report += `**${subject}**: El promedio final en esta asignatura es de **${grade}**. Este resultado es satisfactorio, pero indica que existe un espacio significativo para fortalecer su comprensión de los fundamentos. Le recomendamos repasar los temas clave durante el receso escolar para asegurar una base sólida para el próximo año.\n\n`;
                } else {
                     report += `**${subject}**: Su rendimiento en **${subject}** fue de **${grade}**. Este resultado está en el límite del rango de aprobación, lo que sugiere que se debe prestar una atención especial a los conceptos vistos. Un mayor esfuerzo y una dedicación constante son necesarios para alcanzar un nivel más alto de dominio.\n\n`;
                }
            });
        }

        report += `**Conclusiones y Proyecciones Futuras**\nEl cierre de este ciclo académico es el momento perfecto para reflexionar sobre su trayectoria y establecer nuevas metas. Los logros obtenidos en **${bestSubject[0]}** demuestran claramente su capacidad para alcanzar la excelencia. Le animamos a aplicar las mismas estrategias de estudio, perseverancia y dedicación en todas sus asignaturas.\n\n`;
        report += `Le invitamos a ver este informe como una hoja de ruta para su crecimiento. La educación es un proceso continuo, y cada año le brinda la oportunidad de superar desafíos y descubrir nuevas fortalezas. Estamos seguros de que, con el compromiso necesario, el próximo año escolar traerá consigo aún más éxitos.\n\n`;
        report += `Atentamente,\nDirección Académica del Colegio Santísima Trinidad`;


        return {
            reportText: report,
            chartData: Object.keys(MOCK_GRADES_DATA).map(trimester => {
                const grades = Object.values(MOCK_GRADES_DATA[trimester as keyof typeof MOCK_GRADES_DATA]);
                const average = Math.round(grades.reduce((sum, g) => sum + g, 0) / grades.length);
                return { name: `Trim. ${trimester}`, "Promedio General": average }
            })
        };

    }, []);

     const handleDownloadPdf = () => {
        if (!annualData) return;

        const doc = new jsPDF();
        const primaryColor = "#3CB371";

        // Logo and Header
        const img = new Image();
        img.src = '/logo.png';
        img.onload = () => {
            doc.addImage(img, 'PNG', 14, 15, 20, 20);
            doc.setFontSize(20);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(primaryColor);
            doc.text("INFORME DE RENDIMIENTO ANUAL", doc.internal.pageSize.getWidth() / 2, 30, { align: "center" });

            // Sub-header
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
            doc.text("Gestión:", 120, headerY + 7);
            doc.text(new Date().getFullYear().toString(), 140, headerY + 7);
            doc.setLineWidth(0.5);
            doc.setDrawColor(primaryColor);
            doc.line(14, headerY + 14, doc.internal.pageSize.getWidth() - 14, headerY + 14);

            // Report Body
            doc.setFontSize(11);
            const reportTextForPdf = annualData.reportText.replace(/\*\*/g, ""); // Remove markdown for PDF
            const splitText = doc.splitTextToSize(reportTextForPdf, 180);
            doc.text(splitText, 14, headerY + 25);
            
            // This is a bit of a hack to get the Y position after the text
            const textFinalY = doc.getTextDimensions(splitText).h + headerY + 25;

            // Generate Table Data
            const subjects = Object.keys(MOCK_GRADES_DATA["1"]);
            const annualAverages: Record<string, number> = {};
            subjects.forEach(subject => {
                const grade1 = MOCK_GRADES_DATA["1"][subject] || 0;
                const grade2 = MOCK_GRADES_DATA["2"][subject] || 0;
                const grade3 = MOCK_GRADES_DATA["3"][subject] || 0;
                annualAverages[subject] = Math.round((grade1 + grade2 + grade3) / 3);
            });
             const overallAverage = Math.round(Object.values(annualAverages).reduce((sum, avg) => sum + avg, 0) / subjects.length);

            const tableData = subjects.map(subject => [
                subject,
                annualAverages[subject].toString()
            ]);
            tableData.push([{ content: 'Promedio General Final', styles: { fontStyle: 'bold' } }, { content: overallAverage.toString(), styles: { fontStyle: 'bold' } }]);


            doc.addPage();
            doc.setFontSize(14);
            doc.setTextColor(primaryColor);
            doc.text("Resumen de Calificaciones Anuales", 14, 20);
            autoTable(doc, {
                startY: 30,
                head: [['Asignatura', 'Promedio Anual']],
                body: tableData,
                theme: 'grid',
                headStyles: { fillColor: primaryColor, textColor: "#ffffff", fontStyle: 'bold' },
                styles: { cellPadding: 2.5, fontSize: 9 },
                didParseCell: function (data) {
                    if (data.section === 'body' && data.column.index >= 1) {
                         const grade = parseInt(data.cell.text[0], 10);
                         if (!isNaN(grade) && grade < 70) {
                             data.cell.styles.textColor = '#E53E3E'; // Red for failing
                         }
                    }
                }
            });

            doc.save(`informe-anual-ricardo-siles.pdf`);
        }
    };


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
                                    <CardTitle>Informe de Rendimiento General Anual</CardTitle>
                                    <CardDescription>
                                        Análisis detallado de la evolución del estudiante durante el año.
                                    </CardDescription>
                                </div>
                                <Button onClick={handleDownloadPdf} disabled={isLoading}>
                                    <Download className="mr-2 h-4 w-4" />
                                    Descargar PDF
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="border rounded-lg min-h-[25rem] p-6 bg-secondary/50">
                                {isLoading ? (
                                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                                        <Loader2 className="h-8 w-8 animate-spin mb-4" />
                                        <p className="font-semibold">Generando informe...</p>
                                        <p className="text-sm">Esto puede tomar unos segundos.</p>
                                    </div>
                                ) : annualData?.reportText ? (
                                    <div className="prose prose-sm max-w-none dark:prose-invert">
                                       <FormattedReport text={annualData.reportText} />
                                    </div>
                                ) : (
                                     <div className="flex flex-col items-center justify-center h-full text-destructive">
                                        <p>No se pudo generar el informe.</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
                 <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BarChart className="w-5 h-5 text-primary"/>
                                Evolución del Promedio
                            </CardTitle>
                            <CardDescription>Gráfico del promedio general a lo largo de los trimestres.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div id="annual-chart-container" className="h-[200px] text-xs">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={annualData?.chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" tick={{fontSize: 10}}/>
                                        <YAxis domain={[50, 100]}/>
                                        <Tooltip contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))'}}/>
                                        <Legend wrapperStyle={{fontSize: '12px'}}/>
                                        <Line type="monotone" dataKey="Promedio General" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }}/>
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

