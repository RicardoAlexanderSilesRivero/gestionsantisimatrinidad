
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { BarChart3, FileText, TrendingUp, ArrowRight } from 'lucide-react';

const reportOptions = [
  {
    trimestre: '1',
    title: 'Informe del 1er Trimestre',
    description: 'Análisis detallado y calificaciones del primer período.',
    icon: FileText,
    href: '/dashboard/informe-rendimiento/1',
  },
  {
    trimestre: '2',
    title: 'Informe del 2do Trimestre',
    description: 'Análisis detallado y calificaciones del segundo período.',
    icon: FileText,
    href: '/dashboard/informe-rendimiento/2',
  },
  {
    trimestre: '3',
    title: 'Informe del 3er Trimestre',
    description: 'Análisis detallado y calificaciones del tercer período.',
    icon: FileText,
    href: '/dashboard/informe-rendimiento/3',
  },
  {
    trimestre: 'anual',
    title: 'Informe General Anual',
    description: 'Resumen de la evolución y rendimiento de todo el año escolar.',
    icon: BarChart3,
    href: '/dashboard/informe-rendimiento/anual',
  },
];

export default function PerformanceReportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Centro de Informes de Rendimiento</h1>
        <p className="text-muted-foreground">
          Seleccione un informe para ver el análisis de desempeño académico.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {reportOptions.map((option) => (
          <Link href={option.href} key={option.trimestre}>
            <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all duration-200 group">
              <CardHeader>
                 <div className="flex items-center justify-between">
                    <div className="p-3 rounded-full bg-primary/10 text-primary mb-4">
                      <option.icon className="h-7 w-7" />
                    </div>
                    <span className="text-5xl font-extrabold text-muted-foreground/30">{option.trimestre === 'anual' ? <TrendingUp className="h-10 w-10" /> : option.trimestre}</span>
                 </div>
                <CardTitle className="text-xl">{option.title}</CardTitle>
                <CardDescription>{option.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex justify-end items-end">
                 <div className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all duration-200">
                    <span>Ver Informe</span>
                    <ArrowRight className="h-4 w-4" />
                 </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
