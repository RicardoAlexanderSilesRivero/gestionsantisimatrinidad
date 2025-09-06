"use server";

import { intelligentAcademicCalendar, IntelligentAcademicCalendarInput } from "@/ai/flows/intelligent-academic-calendar";

const MOCK_EVENTS = [
    { name: "Inicio de Clases", date: "2024-09-01", description: "Primer día del año escolar.", audience: "all" },
    { name: "Reunión de Padres (Primaria)", date: "2024-09-15", description: "Reunión general de padres y profesores de primaria.", audience: "parent" },
    { name: "Reunión de Padres (Secundaria)", date: "2024-09-16", description: "Reunión general de padres y profesores de secundaria.", audience: "parent" },
    { name: "Exámenes Parciales", date: "2024-10-20", description: "Semana de exámenes parciales para todos los grados.", audience: "student" },
    { name: "Jornada de Formación Docente", date: "2024-10-18", description: "Día de capacitación para el personal docente. No hay clases para estudiantes.", audience: "teacher" },
    { name: "Entrega de Calificaciones", date: "2024-11-01", description: "Publicación de notas del primer período.", audience: "parent" },
    { name: "Día del Maestro", date: "2024-10-05", description: "Celebración especial para el personal docente.", audience: "teacher" },
    { name: "Feria de Ciencias", date: "2024-11-18", description: "Presentación de proyectos de ciencias. Abierto a toda la comunidad.", audience: "all" },
    { name: "Vacaciones de Invierno", date: "2024-12-20", description: "Inicio del receso de invierno.", audience: "all" },
];

export async function generateCalendar(input: Pick<IntelligentAcademicCalendarInput, 'userRole' | 'userPreferences'>) {
    try {
        const result = await intelligentAcademicCalendar({
            ...input,
            events: JSON.stringify(MOCK_EVENTS),
        });
        return { success: true, calendar: result.calendar };
    } catch (error) {
        console.error(error);
        return { success: false, error: "No se pudo generar el calendario." };
    }
}
