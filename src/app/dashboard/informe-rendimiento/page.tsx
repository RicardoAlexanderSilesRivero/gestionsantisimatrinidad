
"use client";

import AutomatedReportView from "@/components/features/automated-report-view";

export default function PerformanceReportPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline">Informe de Rendimiento Académico</h1>
          <p className="text-muted-foreground">
            Análisis detallado y automatizado del desempeño trimestral.
          </p>
        </div>
      </div>
      <AutomatedReportView />
    </div>
  );
}
