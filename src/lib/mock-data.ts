// --- Centralized Mock Data Source ---

export const subjects = [
    "Matemáticas", "Física", "Química", "Biología", "Ciencias Sociales",
    "Filosofía", "Inglés", "Artes Plásticas y Visuales", "Música", "Educación Física",
];

const generateDimensionGrades = () => {
    const ser = Math.floor(Math.random() * 3) + 8; // 8-10
    const saber = Math.floor(Math.random() * 11) + 25; // 25-35
    const hacer = Math.floor(Math.random() * 11) + 25; // 25-35
    const decidir = Math.floor(Math.random() * 3) + 8; // 8-10
    const autoevaluacion = Math.floor(Math.random() * 3) + 8; // 8-10

    return {
        ser: { grade: ser, max: 10, comment: "Demuestra responsabilidad y respeto." },
        saber: { grade: saber, max: 35, comment: "Comprende los conceptos teóricos clave." },
        hacer: { grade: hacer, max: 35, comment: "Aplica conocimientos en actividades prácticas." },
        decidir: { grade: decidir, max: 10, comment: "Toma decisiones de forma crítica y reflexiva." },
        autoevaluacion: { grade: autoevaluacion, max: 10, comment: "Reflexiona sobre su propio aprendizaje." },
    };
};


const generateGradesData = () => {
    const data: Record<string, Record<string, any>> = {};
    for (let i = 1; i <= 3; i++) {
        data[i.toString()] = subjects.reduce((acc, subject) => {
            const breakdown = generateDimensionGrades();
            const finalGrade = breakdown.ser.grade + breakdown.saber.grade + breakdown.hacer.grade + breakdown.decidir.grade + breakdown.autoevaluacion.grade;

            // Introduce slight variation per trimester for realism
            const variation = Math.floor(Math.random() * 5) - 2; // -2 to +2
            const adjustedFinal = Math.max(0, Math.min(100, finalGrade + variation * (i-1) ));

            acc[subject] = {
                final: adjustedFinal,
                 breakdown
            };
            return acc;
        }, {} as Record<string, any>);
    }
    return { student: data };
};


export const GRADES_DATA = generateGradesData();
