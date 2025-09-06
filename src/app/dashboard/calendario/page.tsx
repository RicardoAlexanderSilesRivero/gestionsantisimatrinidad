"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useRole } from "@/context/role-provider";
import { generateCalendar } from "@/actions/generate-calendar";
import { Loader2, CalendarIcon } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function CalendarPage() {
  const { role } = useRole();
  const [calendarContent, setCalendarContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const roleTextMap = {
    student: 'estudiante',
    parent: 'padre/madre',
    teacher: 'profesor'
  };

  useEffect(() => {
    async function fetchCalendar() {
      setIsLoading(true);
      setError(null);
      setCalendarContent("");
      const result = await generateCalendar({ userRole: role });
      if (result.success && result.calendar) {
        setCalendarContent(result.calendar);
      } else {
        setError(result.error ?? "Ocurrió un error desconocido.");
      }
      setIsLoading(false);
    }
    fetchCalendar();
  }, [role]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-2">
        <div>
          <h1 className="text-3xl font-bold font-headline">Calendario Académico Inteligente</h1>
          <p className="text-muted-foreground">
            Tu calendario personalizado como <span className="font-semibold text-primary">{roleTextMap[role]}</span>.
          </p>
        </div>
      </div>
      <Card className="shadow-md">
        <CardHeader>
          <div className="flex items-center gap-3">
             <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full">
                <CalendarIcon className="h-6 w-6" />
             </div>
             <div>
                <CardTitle>Eventos Relevantes</CardTitle>
                <CardDescription>
                    Eventos y fechas importantes filtrados según tu rol para mantenerte siempre informado.
                </CardDescription>
             </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg min-h-[30rem] flex items-center justify-center p-4 bg-background">
            {isLoading ? (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground">
                <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
                <p className="font-semibold text-lg">Generando tu calendario...</p>
                <p>La IA está personalizando los eventos para ti.</p>
                </div>
            ) : error ? (
                <div className="text-destructive text-center">
                    <p className="font-bold">Error</p>
                    <p>{error}</p>
                </div>
            ) : (
                <ScrollArea className="h-[30rem] w-full">
                <pre className="whitespace-pre-wrap font-sans text-sm p-4">
                    {calendarContent}
                </pre>
                </ScrollArea>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
