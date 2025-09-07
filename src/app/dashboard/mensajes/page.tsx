import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function MessagesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Comunicados</CardTitle>
        <CardDescription>Esta sección está en construcción.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Aquí se publicarán los comunicados oficiales de la institución para padres, estudiantes y personal docente.</p>
      </CardContent>
    </Card>
  );
}
