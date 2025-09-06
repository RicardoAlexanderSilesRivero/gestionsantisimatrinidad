"use client";

import { useRole } from "@/context/role-provider";
import TeacherReportGenerator from "@/components/features/teacher-report-generator";
import StudentReportView from "@/components/features/student-report-view";

export default function PerformanceReportPage() {
  const { role } = useRole();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline">Resumen de Rendimiento Académico</h1>
          <p className="text-muted-foreground">
            Informes personalizados sobre el progreso académico.
          </p>
        </div>
      </div>
      {role === 'teacher' ? <TeacherReportGenerator /> : <StudentReportView />}
    </div>
  );
}
