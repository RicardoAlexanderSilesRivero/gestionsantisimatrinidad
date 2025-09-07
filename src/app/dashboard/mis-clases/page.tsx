
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookCopy, Users, ArrowRight } from 'lucide-react';

const mockClasses = [
  { id: 'fisica-6b', name: "Física", course: "6to 'B' de Secundaria", students: 32 },
  { id: 'quimica-6b', name: "Química", course: "6to 'B' de Secundaria", students: 32 },
  { id: 'matematicas-5a', name: "Matemáticas", course: "5to 'A' de Secundaria", students: 30 },
  { id: 'fisica-4c', name: "Física", course: "4to 'C' de Secundaria", students: 35 },
  { id: 'quimica-4c', name: "Química", course: "4to 'C' de Secundaria", students: 35 },
];

export default function MyClassesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Mis Clases</h1>
        <p className="text-muted-foreground">
          Seleccione una clase para gestionar estudiantes, ver el plan de estudios y administrar recursos.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockClasses.map((clase) => (
          <Card key={clase.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">{clase.name}</CardTitle>
                  <CardDescription>{clase.course}</CardDescription>
                </div>
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <BookCopy className="h-7 w-7" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center text-muted-foreground">
                <Users className="w-5 h-5 mr-2" />
                <span>{clase.students} estudiantes</span>
              </div>
            </CardContent>
            <CardFooter>
              <Link href={`/dashboard/mis-clases/${clase.id}`} className="w-full">
                <Button className="w-full">
                  <span>Gestionar Clase</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
