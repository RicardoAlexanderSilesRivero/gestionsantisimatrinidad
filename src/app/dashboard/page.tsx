"use client";

import { useRole } from "@/context/role-provider";
import StudentDashboard from "@/components/dashboard/student-dashboard";
import ParentDashboard from "@/components/dashboard/parent-dashboard";
import TeacherDashboard from "@/components/dashboard/teacher-dashboard";
import { AnimatePresence, motion } from "framer-motion";

export default function DashboardPage() {
  const { role } = useRole();

  const dashboards = {
    student: <StudentDashboard />,
    parent: <ParentDashboard />,
    teacher: <TeacherDashboard />,
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={role}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.2 }}
      >
        {dashboards[role]}
      </motion.div>
    </AnimatePresence>
  );
}
