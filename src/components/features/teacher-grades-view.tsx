
"use client";

import { useState, useEffect, useMemo } from "react";
import * as XLSX from "xlsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { GRADES_DATA, MOCK_CLASSES_WITH_STUDENTS, Student } from "@/lib/mock-data";
import { Loader2, Save, FileDown } from "lucide-react";

const DIMENSIONS = {
  ser: { name: "Ser", max: 10 },
  saber: { name: "Saber", max: 35 },
  hacer: { name: "Hacer", max: 35 },
  decidir: { name: "Decidir", max: 10 },
  autoevaluacion: { name: "Autoevaluación", max: 10 },
};

type DimensionKey = keyof typeof DIMENSIONS;
type StudentGrades = Record<DimensionKey, number | ''>;

export default function TeacherGradesView() {
  const [selectedClassId, setSelectedClassId] = useState(MOCK_CLASSES_WITH_STUDENTS[0].id);
  const [selectedTrimester, setSelectedTrimester] = useState("1");
  const [grades, setGrades] = useState<Record<string, StudentGrades>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const selectedClass = useMemo(() => MOCK_CLASSES_WITH_STUDENTS.find(c => c.id === selectedClassId), [selectedClassId]);
  const students = selectedClass?.students || [];

  useEffect(() => {
    setIsLoading(true);
    // Simulate fetching data
    setTimeout(() => {
      const initialGrades: Record<string, StudentGrades> = {};
      const classKey = selectedClassId.split('-')[0]; // e.g., 'fisica'
      
      students.forEach(student => {
        // Find if this student has grades in the mock data, otherwise initialize empty
        const studentData = GRADES_DATA.student[selectedTrimester as keyof typeof GRADES_DATA.student];
        
        // This is a simplified lookup. In a real app, you'd use student IDs.
        const studentGradesInSubject = Object.values(studentData).find((subj: any) => 
            subj.students && subj.students[student.name]
        );
        const studentGrades = studentGradesInSubject ? studentGradesInSubject.students[student.name][classKey] : null;


        if (studentGrades) {
             initialGrades[student.id] = {
                ser: studentGrades.breakdown.ser.grade,
                saber: studentGrades.breakdown.saber.grade,
                hacer: studentGrades.breakdown.hacer.grade,
                decidir: studentGrades.breakdown.decidir.grade,
                autoevaluacion: studentGrades.breakdown.autoevaluacion.grade,
            };
        } else {
             initialGrades[student.id] = {
                ser: '', saber: '', hacer: '', decidir: '', autoevaluacion: ''
            };
        }
      });

      setGrades(initialGrades);
      setIsLoading(false);
    }, 500);
  }, [selectedClassId, selectedTrimester, students]);

  const handleGradeChange = (studentId: string, dimension: DimensionKey, value: string) => {
    const numericValue = value === '' ? '' : parseInt(value, 10);
    const max = DIMENSIONS[dimension].max;

    if (numericValue !== '' && (isNaN(numericValue) || numericValue < 0 || numericValue > max)) {
        toast({
            variant: "destructive",
            title: "Error de Validación",
            description: `La nota para ${DIMENSIONS[dimension].name} debe estar entre 0 y ${max}.`,
        });
        return;
    }
    
    setGrades(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [dimension]: numericValue,
      },
    }));
  };

  const calculateFinalGrade = (studentId: string) => {
    const studentGrades = grades[studentId];
    if (!studentGrades) return 0;
    return (Object.keys(DIMENSIONS) as DimensionKey[]).reduce((sum, dim) => {
      return sum + (Number(studentGrades[dim]) || 0);
    }, 0);
  };
  
  const handleSaveChanges = () => {
    setIsSaving(true);
    // Simulate API call to save data
    setTimeout(() => {
        setIsSaving(false);
        toast({
            title: "Calificaciones Guardadas",
            description: `Las notas para ${selectedClass?.name} - ${selectedClass?.course} se han guardado exitosamente.`,
        });
        console.log("Saving data:", grades);
    }, 1000);
  };

  const handleExportExcel = () => {
    if (!selectedClass) return;

    const dataToExport = students.map(student => {
        const finalGrade = calculateFinalGrade(student.id);
        return {
            "Estudiante": student.name,
            [`Ser (${DIMENSIONS.ser.max}pts)`]: grades[student.id]?.ser ?? '',
            [`Saber (${DIMENSIONS.saber.max}pts)`]: grades[student.id]?.saber ?? '',
            [`Hacer (${DIMENSIONS.hacer.max}pts)`]: grades[student.id]?.hacer ?? '',
            [`Decidir (${DIMENSIONS.decidir.max}pts)`]: grades[student.id]?.decidir ?? '',
            [`Autoevaluación (${DIMENSIONS.autoevaluacion.max}pts)`]: grades[student.id]?.autoevaluacion ?? '',
            "Nota Final": finalGrade
        };
    });

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Calificaciones");

    // Adjust column widths
    const columnWidths = [
      { wch: 30 }, // Estudiante
      { wch: 15 }, // Ser
      { wch: 15 }, // Saber
      { wch: 15 }, // Hacer
      { wch: 15 }, // Decidir
      { wch: 20 }, // Autoevaluación
      { wch: 15 }, // Nota Final
    ];
    worksheet["!cols"] = columnWidths;

    const fileName = `calificaciones-${selectedClass.name.replace(/ /g, '_')}-${selectedClass.course.replace(/ /g, '_')}-trimestre_${selectedTrimester}.xlsx`;
    XLSX.writeFile(workbook, fileName);

     toast({
        title: "Exportación Exitosa",
        description: `El archivo ${fileName} ha sido descargado.`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Gestión de Calificaciones</h1>
        <p className="text-muted-foreground">
          Seleccione una clase y un trimestre para ingresar o modificar las calificaciones.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div className="flex-1">
             <CardTitle>Hoja de Calificaciones</CardTitle>
             <CardDescription>Ingrese las notas en las 5 dimensiones. La nota final se calculará automáticamente.</CardDescription>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Select value={selectedClassId} onValueChange={setSelectedClassId}>
              <SelectTrigger className="w-full sm:w-auto md:w-[240px]">
                <SelectValue placeholder="Seleccionar Clase" />
              </SelectTrigger>
              <SelectContent>
                {MOCK_CLASSES_WITH_STUDENTS.map(clase => (
                    <SelectItem key={clase.id} value={clase.id}>{clase.name} - {clase.course}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedTrimester} onValueChange={setSelectedTrimester}>
              <SelectTrigger className="w-full sm:w-auto md:w-[180px]">
                <SelectValue placeholder="Seleccionar Trimestre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1er Trimestre</SelectItem>
                <SelectItem value="2">2do Trimestre</SelectItem>
                <SelectItem value="3">3er Trimestre</SelectItem>
              </SelectContent>
            </Select>
             <Button onClick={handleExportExcel} variant="outline">
                <FileDown className="mr-2 h-4 w-4" />
                Exportar
            </Button>
             <Button onClick={handleSaveChanges} disabled={isSaving}>
                {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Guardar
            </Button>
          </div>
        </CardHeader>
        <CardContent>
            <div className="relative w-full overflow-auto">
                <Table className="min-w-max">
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead className="sticky left-0 bg-card font-semibold w-[250px] z-10">Estudiante</TableHead>
                            {Object.entries(DIMENSIONS).map(([key, { name, max }]) => (
                                <TableHead key={key} className="text-center w-32">
                                    {name} <span className="font-normal text-muted-foreground">({max}pts)</span>
                                </TableHead>
                            ))}
                            <TableHead className="text-center font-semibold w-32">Nota Final</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={Object.keys(DIMENSIONS).length + 2} className="h-48 text-center">
                                    <div className="flex justify-center items-center gap-2 text-muted-foreground">
                                        <Loader2 className="h-6 w-6 animate-spin" />
                                        <span>Cargando estudiantes...</span>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            students.map(student => {
                                const finalGrade = calculateFinalGrade(student.id);
                                return (
                                <TableRow key={student.id}>
                                    <TableCell className="sticky left-0 bg-card font-medium w-[250px] z-10">{student.name}</TableCell>
                                    {(Object.keys(DIMENSIONS) as DimensionKey[]).map(dim => (
                                        <TableCell key={dim} className="px-2 py-1 w-32">
                                            <Input
                                                type="number"
                                                className="text-center"
                                                value={grades[student.id]?.[dim] ?? ''}
                                                onChange={(e) => handleGradeChange(student.id, dim, e.target.value)}
                                                max={DIMENSIONS[dim].max}
                                                min={0}
                                            />
                                        </TableCell>
                                    ))}
                                    <TableCell className="text-center font-bold text-lg w-32">
                                        <span className={finalGrade < 51 ? 'text-destructive' : 'text-primary'}>
                                            {finalGrade}
                                        </span>
                                    </TableCell>
                                </TableRow>
                                )
                            })
                        )}
                    </TableBody>
                </Table>
                {students.length === 0 && !isLoading && (
                    <div className="text-center h-48 flex justify-center items-center text-muted-foreground">
                        No hay estudiantes en esta clase.
                    </div>
                )}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
