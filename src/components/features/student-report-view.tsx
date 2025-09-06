"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPerformanceSummary } from "@/actions/generate-summary";
import { Loader2, FileText, Download } from "lucide-react";
import { Button } from "../ui/button";

const MOCK_STUDENT_DATA = {
    studentName: "Alex Gómez",
    strengths: "Excelente participación en clase, demuestra gran creatividad en proyectos de arte y literatura. Muy buen compañero y colaborativo en trabajos en equipo.",
    areasForImprovement: "Necesita mejorar la puntualidad en la entrega de tareas de matemáticas. Se recomienda practicar la resolución de problemas lógicos.",
    overallPerformance: "Bueno, con gran potencial de crecimiento.",
    teacherNotes: "Alex muestra una actitud muy positiva hacia el aprendizaje. Con un poco más de enfoque en las materias exactas, su rendimiento será excelente."
};

export default function StudentReportView() {
    const [isLoading, setIsLoading] = useState(true);
    const [summary, setSummary] = useState("");

    useEffect(() => {
        async function fetchSummary() {
            setIsLoading(true);
            const result = await getPerformanceSummary(MOCK_STUDENT_DATA);
            if(result.success && result.summary) {
                setSummary(result.summary);
            } else {
                setSummary("No se pudo cargar el informe de rendimiento en este momento.");
            }
            setIsLoading(false);
        }
        fetchSummary();
    }, []);


    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                        <CardTitle>Informe de Rendimiento de Alex Gómez</CardTitle>
                        <CardDescription>
                            Resumen del último período académico.
                        </CardDescription>
                    </div>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Descargar PDF
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="border rounded-lg min-h-[20rem] p-6 bg-background">
                    {isLoading ? (
                        <div className="flex items-center justify-center h-full text-muted-foreground">
                            <Loader2 className="h-6 w-6 animate-spin mr-2" />
                            Cargando informe...
                        </div>
                    ) : (
                        <div className="prose prose-sm max-w-none dark:prose-invert">
                             <div className="flex items-start gap-4">
                                <FileText className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                                <pre className="whitespace-pre-wrap font-sans text-base m-0 p-0">
                                    {summary}
                                </pre>
                             </div>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
