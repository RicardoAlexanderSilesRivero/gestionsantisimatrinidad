
"use client";

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import jsPDF from "jspdf";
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
import { generateAnnualSummary } from '@/actions/generate-annual-summary';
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

const MOCK_GRADES_DATA = {
    "1": { "Matemáticas": 80, "Física": 75, "Química": 72, "Biología": 85, "Ciencias Sociales": 88, "Filosofía": 90, "Inglés": 92, "Artes Plásticas y Visuales": 80, "Música": 85, "Educación Física": 95 },
    "2": { "Matemáticas": 75, "Física": 68, "Química": 80, "Biología": 82, "Ciencias Sociales": 90, "Filosofía": 85, "Inglés": 93, "Artes Plásticas y Visuales": 82, "Música": 88, "Educación Física": 96 },
    "3": { "Matemáticas": 85, "Física": 78, "Química": 85, "Biología": 88, "Ciencias Sociales": 92, "Filosofía": 88, "Inglés": 95, "Artes Plásticas y Visuales": 85, "Música": 90, "Educación Física": 98 }
};

export default function AnnualReportPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [summary, setSummary] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const chartData = useMemo(() => {
        return Object.keys(MOCK_GRADES_DATA).map(trimester => {
            const grades = Object.values(MOCK_GRADES_DATA[trimester as keyof typeof MOCK_GRADES_DATA]);
            const average = Math.round(grades.reduce((sum, g) => sum + g, 0) / grades.length);
            return {
                name: `Trim. ${trimester}`,
                "Promedio General": average
            }
        })
    }, []);

    useEffect(() => {
        const fetchSummary = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const result = await generateAnnualSummary({
                    studentName: "Ricardo Siles",
                    grades: JSON.stringify(MOCK_GRADES_DATA, null, 2),
                });
                if (result.success) {
                    setSummary(result.summary);
                } else {
                    setError(result.error ?? "Ocurrió un error desconocido.");
                }
            } catch (e) {
                setError("No se pudo generar el resumen. Por favor, inténtelo de nuevo más tarde.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchSummary();
    }, []);

     const handleDownloadPdf = () => {
        if (!summary) return;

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
            const reportText = summary.replace(/\*\*/g, ""); // Remove markdown for PDF
            const splitText = doc.splitTextToSize(reportText, 180);
            doc.text(splitText, 14, headerY + 25);
            
            // Add chart
            const chartElement = document.getElementById('annual-chart-container');
            if (chartElement) {
                const canvas = chartElement.querySelector('canvas');
                if (canvas) {
                    const finalY = doc.previousAutoTable ? doc.previousAutoTable.finalY : headerY + 25 + splitText.length * 5;
                    const imgData = canvas.toDataURL('image/png');
                    doc.addPage();
                    doc.setFontSize(14);
                    doc.setTextColor(primaryColor);
                    doc.text("Evolución del Promedio Anual", 14, 20);
                    doc.addImage(imgData, 'PNG', 14, 30, 180, 100);
                }
            }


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
                                        Análisis de IA sobre la evolución del estudiante durante el año.
                                    </CardDescription>
                                </div>
                                <Button onClick={handleDownloadPdf} disabled={isLoading || !!error}>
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
                                        <p className="font-semibold">Generando análisis de IA...</p>
                                        <p className="text-sm">Esto puede tomar unos segundos.</p>
                                    </div>
                                ) : error ? (
                                     <div className="flex flex-col items-center justify-center h-full text-destructive">
                                        <p>{error}</p>
                                        <Button variant="link" onClick={() => window.location.reload()}>Reintentar</Button>
                                    </div>
                                ) : (
                                    <div className="flex items-start gap-4">
                                        <Sparkles className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                                        <FormattedReport text={summary || ''} />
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
                                    <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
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

