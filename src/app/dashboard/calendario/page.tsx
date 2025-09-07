
"use client";

import { useState, useMemo, useEffect } from "react";
import { format, isSameDay } from "date-fns";
import { es } from "date-fns/locale";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useRole } from "@/context/role-provider";
import { Loader2, Calendar as CalendarIcon, Clock, Users, BookOpen, PlusCircle } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { DayContentProps, DayContent } from "react-day-picker";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const eventTypeConfig = {
    exam: { icon: BookOpen, color: "bg-red-500", label: "Examen" },
    task: { icon: BookOpen, color: "bg-yellow-500", label: "Tarea" },
    meeting: { icon: Users, color: "bg-blue-500", label: "Reunión" },
    holiday: { icon: CalendarIcon, color: "bg-green-500", label: "Feriado" },
    event: { icon: CalendarIcon, color: "bg-purple-500", label: "Evento" }
};

type EventType = keyof typeof eventTypeConfig;

// Se genera dinámicamente para el año actual para evitar discrepancias
const generateMockEvents = () => {
    const currentYear = new Date().getFullYear();
    return [
        { id: 1, date: new Date(`${currentYear}-09-10T11:30:00`), title: "Examen Trimestral de Matemáticas", type: "exam", audience: ["student", "teacher"], course: "6to B", subject: "Matemáticas", description: "Evaluación final del primer trimestre." },
        { id: 2, date: new Date(`${currentYear}-09-10T00:00:00`), title: "Día del Maestro", type: "holiday", audience: ["teacher", "parent"], description: "Asueto para el personal docente." },
        { id: 3, date: new Date(`${currentYear}-09-15T19:00:00`), title: "Reunión de Padres", type: "meeting", audience: ["parent", "teacher"], description: "Entrega de calificaciones y seguimiento académico." },
        { id: 4, date: new Date(`${currentYear}-09-25T23:59:00`), title: "Entrega Ensayo de Historia", type: "task", audience: ["student"], course: "6to B", subject: "Historia" },
        { id: 5, date: new Date(`${currentYear}-10-05T09:00:00`), title: "Feria de Ciencias", type: "event", audience: ["all"], description: "Presentación de proyectos de todos los cursos." },
    ];
};

export default function CalendarPage() {
  const { role } = useRole();
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [filter, setFilter] = useState<EventType | 'all'>('all');
  const MOCK_EVENTS = useMemo(() => generateMockEvents(), []);

  useEffect(() => {
    // Retrasa la inicialización de la fecha al cliente para evitar errores de hidratación
    if (!date) {
        setDate(new Date());
    }
  }, [date]);

  const filteredEvents = useMemo(() => {
    return MOCK_EVENTS.filter(event => {
      const roleMatch = event.audience.includes(role) || event.audience.includes("all");
      const filterMatch = filter === 'all' || event.type === filter;
      return roleMatch && filterMatch;
    });
  }, [role, filter, MOCK_EVENTS]);

  const eventsForSelectedDay = useMemo(() => {
    if (!date) return [];
    return filteredEvents
      .filter(event => isSameDay(event.date, date))
      .sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [date, filteredEvents]);
  
  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
  }

  const CustomDay = (props: DayContentProps) => {
    const dayEvents = useMemo(() => MOCK_EVENTS.filter(event => {
        const roleMatch = event.audience.includes(role) || event.audience.includes("all");
        return isSameDay(event.date, props.date) && roleMatch;
    }), [props.date]);

    const filteredDayEvents = dayEvents.filter(event => filter === 'all' || event.type === filter);

    return (
        <div className="relative h-full w-full flex items-center justify-center">
            <DayContent {...props} />
            {filteredDayEvents.length > 0 && (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex space-x-1">
                {filteredDayEvents.slice(0, 3).map(event => {
                     const config = eventTypeConfig[event.type as EventType];
                     return <div key={event.id} className={`h-1.5 w-1.5 rounded-full ${config.color}`}></div>
                })}
                </div>
            )}
        </div>
    );
  }

  if (!date) {
      return (
          <div className="flex items-center justify-center h-[calc(100vh-10rem)]">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
      );
  }


  return (
    <Card className="max-w-5xl mx-auto w-full">
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
            <div>
              <h1 className="text-3xl font-bold font-headline">Calendario Académico</h1>
              <p className="text-muted-foreground">
                Organiza y visualiza los eventos importantes del año escolar.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
                {role === 'teacher' && (
                  <Button>
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    Agregar Evento
                  </Button>
                )}
                {role !== 'teacher' && (
                  <ToggleGroup type="single" defaultValue="all" value={filter} onValueChange={(value: EventType | 'all') => value && setFilter(value)} className="justify-start">
                      <ToggleGroupItem value="all" aria-label="Ver todos">Todos</ToggleGroupItem>
                      <ToggleGroupItem value="exam" aria-label="Filtrar por exámenes">Exámenes</ToggleGroupItem>
                      <ToggleGroupItem value="task" aria-label="Filtrar por tareas">Tareas</ToggleGroupItem>
                  </ToggleGroup>
                )}
            </div>
        </div>
      </CardHeader>
      <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="md:col-span-3">
                 <div className="p-4 border rounded-lg">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={handleDateSelect}
                        className="p-0"
                        locale={es}
                        components={{
                          DayContent: CustomDay,
                        }}
                    />
                 </div>
              </div>
              <div className="md:col-span-2">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold capitalize">
                      {format(date, "eeee, d 'de' MMMM", { locale: es })}
                  </h3>
                  <div className="border rounded-lg min-h-[25rem] max-h-[25rem] overflow-y-auto pr-2 p-4 space-y-4">
                      {eventsForSelectedDay.length > 0 ? (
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
                                              <span>{format(event.date, "HH:mm")}</span>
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
                </div>
              </div>
          </div>
      </CardContent>
    </Card>
  );
}
