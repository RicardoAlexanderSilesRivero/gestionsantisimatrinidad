
"use client";

import { useRole } from "@/context/role-provider";
import GradesView from "@/components/features/grades-view";
import TeacherGradesView from "@/components/features/teacher-grades-view";

export default function GradesPage() {
  const { role } = useRole();

  if (role === 'teacher') {
    return <TeacherGradesView />;
  }
  
  return <GradesView />;
}
