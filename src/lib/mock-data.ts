// --- Centralized Mock Data Source ---

export const subjects = [
    "Matemáticas", "Física", "Química", "Biología", "Ciencias Sociales",
    "Filosofía", "Inglés", "Artes Plásticas y Visuales", "Música", "Educación Física",
];

const generateSubjectGrades = (subject: string) => {
    // Consistent randomization based on subject to avoid wild swings
    const base = subject.length * 5;
    const randomFactor = ((base % 100) / 100);

    let grade;
    if (["Física", "Química"].includes(subject)) {
        grade = Math.floor(randomFactor * 25) + 50; // 50-75
    } else if (["Música", "Educación Física", "Artes Plásticas y Visuales"].includes(subject)) {
        grade = Math.floor(randomFactor * 15) + 85; // 85-100
    } else {
        grade = Math.floor(randomFactor * 40) + 60; // 60-100
    }
    
    // Breakdown logic
    const finalGrade = Math.min(100, Math.max(30, grade));
    const examsGrade = Math.min(100, finalGrade + Math.floor(Math.random() * 5));
    const tasksGrade = Math.min(100, finalGrade - Math.floor(Math.random() * 5));
    const attendancePercentage = Math.floor(Math.random() * 11) + 90; // 90-100%

    return {
        final: finalGrade,
        breakdown: {
            exams: { grade: examsGrade, comment: "Desempeño consistente en evaluaciones." },
            tasks: { grade: tasksGrade, comment: "Entrega puntual de trabajos prácticos." },
            attendance: { percentage: attendancePercentage, comment: "Participación activa en clase." },
        }
    };
};

const generateTrimesterData = () => {
    return subjects.reduce((acc, subject) => {
        acc[subject] = generateSubjectGrades(subject);
        return acc;
    }, {} as Record<string, any>);
}


const generateGradesData = () => {
    const data: Record<string, Record<string, any>> = {};
    for (let i = 1; i <= 3; i++) {
        data[i.toString()] = subjects.reduce((acc, subject) => {
            const baseGrade = generateSubjectGrades(subject).final;
            // Introduce slight variation per trimester
            const variation = Math.floor(Math.random() * 11) - 5; // -5 to +5
            const finalGrade = Math.max(0, Math.min(100, baseGrade + variation * (i - 1) ));
            
             const examsGrade = Math.min(100, finalGrade + Math.floor(Math.random() * 5));
             const tasksGrade = Math.min(100, finalGrade - Math.floor(Math.random() * 5));
             const attendancePercentage = Math.floor(Math.random() * 11) + 90;

            acc[subject] = {
                final: finalGrade,
                 breakdown: {
                    exams: { grade: examsGrade, comment: "Desempeño consistente en evaluaciones." },
                    tasks: { grade: tasksGrade, comment: "Entrega puntual de trabajos prácticos." },
                    attendance: { percentage: attendancePercentage, comment: "Participación activa en clase." },
                }
            };
            return acc;
        }, {} as Record<string, any>);
    }
    return { student: data };
};


export const GRADES_DATA = generateGradesData();
