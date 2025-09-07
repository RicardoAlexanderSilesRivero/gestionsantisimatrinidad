
"use client";

import { useState, useEffect, useMemo } from "react";
import { format, isSameDay } from "date-fns";
import { es } from "date-fns/locale";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useRole } from "@/context/role-provider";
import { Loader2, Calendar as CalendarIcon, Clock, Users, BookOpen, PlusCircle } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Datos de ejemplo mejorados para simular una base de datos de eventos.
const MOCK_EVENTS = [
    { id: 1, date: "2024-09-10T10:30:00", title: "Examen Trimestral de Matemáticas", type: "exam", audience: ["student", "teacher"], course: "6to B", subject: "Matemáticas", description: "Evaluación final del primer trimestre." },
    { id: 2, date: "2024-09-10T00:00:00", title: "Día del Maestro", type: "holiday", audience: ["teacher", "parent"], description: "Asueto para el personal docente." },
    { id: 3, date: "2024-09-15T19:00:00", title: "Reunión de Padres", type: "meeting", audience: ["parent", "teacher"], description: "Entrega de calificaciones y seguimiento académico." },
    { id: 4, date: "2024-09-25T23:59:00", title: "Entrega Ensayo de Historia", type: "task", audience: ["student"], course: "6to B", subject: "Historia" },
    { id: 5, date: "2024-10-05T09:00:00", title: "Feria de Ciencias", type: "event", audience: ["all"], description: "Presentación de proyectos de todos los cursos." },
];

const eventTypeConfig = {
    exam: { icon: BookOpen, color: "bg-red-500", label: "Examen" },
    task: { icon: BookOpen, color: "bg-yellow-500", label: "Tarea" },
    meeting: { icon: Users, color: "bg-blue-500", label: "Reunión" },
    holiday: { icon: CalendarIcon, color: "bg-green-500", label: "Feriado" },
    event: { icon: CalendarIcon, color: "bg-purple-500", label: "Evento" }
};

type EventType = keyof typeof eventTypeConfig;

export default function CalendarPage() {
  const { role } = useRole();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isLoading, setIsLoading] = useState(false);
  
  const filteredEvents = useMemo(() => {
    return MOCK_EVENTS.filter(event => 
      event.audience.includes(role) || event.audience.includes("all")
    );
  }, [role]);

  const eventsForSelectedDay = useMemo(() => {
    if (!date) return [];
    return filteredEvents
      .filter(event => isSameDay(new Date(event.date), date))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [date, filteredEvents]);
  
  const handleDateSelect = (selectedDate: Date | undefined) => {
    setIsLoading(true);
    setDate(selectedDate);
    // Simula una carga de datos al seleccionar un día
    setTimeout(() => setIsLoading(false), 300);
  }

  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row justify-between md:items-center gap-2">
        <div>
          <h1 className="text-3xl font-bold font-headline">Calendario Académico</h1>
          <p className="text-muted-foreground">
            Organiza y visualiza los eventos importantes del año escolar.
          </p>
        </div>
        {role === 'teacher' && (
          <Button>
            <PlusCircle className="mr-2 h-4 w-4"/>
            Agregar Evento
          </Button>
        )}
      </div>

      <Card className="shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-3">
          <div className="lg:col-span-2 lg:border-r">
             <Calendar
                mode="single"
                selected={date}
                onSelect={handleDateSelect}
                className="p-4"
                locale={es}
                modifiers={{
                    hasEvent: filteredEvents.map(event => new Date(event.date))
                }}
                modifiersStyles={{
                    hasEvent: { 
                        fontWeight: 'bold', 
                        color: 'hsl(var(--primary))'
                    }
                }}
                components={{
                    Day: ({ date, ...props }) => {
                        const dayEvents = filteredEvents.filter(event => isSameDay(new Date(event.date), date));
                        return (
                            <div className="relative">
                                <props.children />
                                {dayEvents.length > 0 && (
                                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex space-x-1">
                                    {dayEvents.slice(0, 3).map(event => {
                                         const config = eventTypeConfig[event.type as EventType];
                                         return <div key={event.id} className={`h-1.5 w-1.5 rounded-full ${config.color}`}></div>
                                    })}
                                    </div>
                                )}
                            </div>
                        );
                    }
                }}
            />
          </div>
          <div className="lg:col-span-1">
            <CardHeader>
                <CardTitle>
                  {date ? format(date, "eeee, d 'de' MMMM", { locale: es }) : "Seleccione una fecha"}
                </CardTitle>
                <CardDescription>Eventos programados para hoy.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="min-h-[25rem] max-h-[25rem] overflow-y-auto pr-2 space-y-4">
                {isLoading ? (
                     <div className="flex items-center justify-center h-full text-muted-foreground">
                        <Loader2 className="h-6 w-6 animate-spin mr-2" />
                        Cargando...
                    </div>
                ): eventsForSelectedDay.length > 0 ? (
                    eventsForSelectedDay.map(event => {
                        const config = eventTypeConfig[event.type as EventType];
                        const Icon = config.icon;
                        return (
                             <div key={event.id} className="flex items-start gap-4 p-3 rounded-lg bg-secondary">
                                <div className={`flex-shrink-0 mt-1 h-3 w-3 rounded-full ${config.color}`}></div>
                                <div className="flex-1">
                                    <p className="font-semibold">{event.title}</p>
                                    <p className="text-sm text-muted-foreground">{event.description}</p>
                                    <div className="flex items-center text-xs text-muted-foreground mt-2">
                                        <Clock className="h-3 w-3 mr-1.5"/>
                                        <span>{format(new Date(event.date), "p", { locale: es })}</span>
                                        {event.subject && <span className="mx-2">|</span>}
                                        {event.subject && <span>{event.subject}</span>}
                                    </div>
                                </div>
                             </div>
                        )
                    })
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground text-center">
                        <p>No hay eventos programados para este día.</p>
                    </div>
                )}
                </div>
            </CardContent>
          </div>
        </div>
      </Card>
    </div>
  );
}
