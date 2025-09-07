
// --- Centralized Mock Data Source ---

export const subjects = [
    "Matemáticas", "Física", "Química", "Biología", "Ciencias Sociales",
    "Filosofía", "Inglés", "Artes Plásticas y Visuales", "Música", "Educación Física",
];

export interface Student {
    id: string;
    name: string;
    avatar?: string;
    status?: 'regular' | 'riesgo';
}


const ALL_STUDENTS: Student[] = [
      { id: 'S001', name: 'Ana Sofía Flores', avatar: 'AS', status: 'regular' },
      { id: 'S002', name: 'Carlos Daniel Paredes', avatar: 'CP', status: 'regular' },
      { id: 'S003', name: 'Ricardo Alexander Siles Rivero', avatar: 'RS', status: 'riesgo' },
      { id: 'S004', name: 'Valeria Rojas', avatar: 'VR', status: 'regular' },
      { id: 'S005', name: 'Mateo Quispe', avatar: 'MQ', status: 'regular' },
      { id: 'S006', name: 'Lucia Guzman', avatar: 'LG', status: 'regular' },
      { id: 'S007', name: 'Javier Mamani', avatar: 'JM', status: 'regular' },
      { id: 'S008', name: 'Sofia Fernandez', avatar: 'SF', status: 'regular' },
      { id: 'S009', name: 'Diego Rivera', avatar: 'DR', status: 'regular' },
      { id: 'S010', name: 'Camila Torres', avatar: 'CT', status: 'regular' },
];

// Assign students to classes
export const MOCK_CLASSES_WITH_STUDENTS = [
  { id: 'fisica-6b', name: "Física", course: "6to 'B' de Secundaria", students: ALL_STUDENTS.slice(0, 5) },
  { id: 'quimica-6b', name: "Química", course: "6to 'B' de Secundaria", students: ALL_STUDENTS.slice(0, 5) },
  { id: 'matematicas-5a', name: "Matemáticas", course: "5to 'A' de Secundaria", students: ALL_STUDENTS.slice(5) },
  { id: 'fisica-4c', name: "Física", course: "4to 'C' de Secundaria", students: ALL_STUDENTS.slice(2, 7) },
  { id: 'quimica-4c', name: "Química", course: "4to 'C' de Secundaria", students: ALL_STUDENTS.slice(2, 7) },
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
    const studentNames = ["Ricardo Alexander Siles Rivero"]; // Simulating for one student for parent/student view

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
    
    // Structure for student/parent view (single student)
    const studentData: Record<string, any> = {};
    for (let i = 1; i <= 3; i++) {
        studentData[i.toString()] = data[i.toString()];
    }

    return { student: studentData };
};


export const GRADES_DATA = generateGradesData();
