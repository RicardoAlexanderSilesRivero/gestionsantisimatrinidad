
"use client";

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, BookOpen, FileText, Link as LinkIcon, Download, Upload } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const mockClassesData: Record<string, any> = {
  'fisica-6b': {
    name: "Física",
    course: "6to 'B' de Secundaria",
    students: [
      { id: '001', name: 'Ana Sofía Flores', avatar: 'AS', status: 'regular' },
      { id: '002', name: 'Carlos Daniel Paredes', avatar: 'CP', status: 'regular' },
      { id: '003', name: 'Ricardo Siles', avatar: 'RS', status: 'riesgo' },
      { id: '004', name: 'Valeria Rojas', avatar: 'VR', status: 'regular' },
    ],
    plan: [
        { unit: 1, title: 'Introducción a la Cinemática', status: 'completado' },
        { unit: 2, title: 'Dinámica y Leyes de Newton', status: 'en_progreso' },
        { unit: 3, title: 'Trabajo, Energía y Potencia', status: 'pendiente' },
        { unit: 4, title: 'Termodinámica', status: 'pendiente' },
    ],
    resources: [
        { id: 1, type: 'pdf', title: 'Guía de Laboratorio N°1.pdf', icon: FileText },
        { id: 2, type: 'link', title: 'Video sobre Leyes de Newton', icon: LinkIcon },
        { id: 3, type: 'pdf', title: 'Ejercicios Propuestos - Tema 2.pdf', icon: FileText },
    ]
  }
};

export default function ClassManagementPage() {
  const params = useParams();
  const router = useRouter();
  const classId = params.classId as string;
  const classData = mockClassesData[classId];

  if (!classData) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-2xl font-bold">Clase no encontrada</h2>
            <p className="text-muted-foreground">La clase que buscas no existe o no tienes permiso para verla.</p>
            <Button onClick={() => router.push('/dashboard/mis-clases')} className="mt-4">
                Volver a Mis Clases
            </Button>
        </div>
    );
  }

  const { name, course, students, plan, resources } = classData;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/mis-clases">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold font-headline">{name} - {course}</h1>
          <p className="text-muted-foreground">Panel de gestión de la clase.</p>
        </div>
      </div>

      <Tabs defaultValue="students" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="students">Estudiantes</TabsTrigger>
          <TabsTrigger value="plan">Plan de Estudios</TabsTrigger>
          <TabsTrigger value="resources">Recursos</TabsTrigger>
        </TabsList>
        
        <TabsContent value="students">
          <Card>
            <CardHeader>
              <CardTitle>Lista de Estudiantes</CardTitle>
              <CardDescription>Listado completo de los estudiantes inscritos en {name} - {course}.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px]"></TableHead>
                    <TableHead>Nombre del Estudiante</TableHead>
                    <TableHead className="text-right">Estado Académico</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student: any) => (
                    <TableRow key={student.id}>
                      <TableCell>
                        <Avatar>
                          <AvatarImage src={`https://i.pravatar.cc/150?u=${student.id}`} />
                          <AvatarFallback>{student.avatar}</AvatarFallback>
                        </Avatar>
                      </TableCell>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant={student.status === 'riesgo' ? 'destructive' : 'secondary'}>
                          {student.status === 'riesgo' ? 'En Riesgo' : 'Regular'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="plan">
            <Card>
                <CardHeader>
                    <CardTitle>Plan de Estudios</CardTitle>
                    <CardDescription>Progreso de las unidades temáticas de la materia.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     {plan.map((unit: any) => (
                        <div key={unit.unit} className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                            <div className="flex items-center gap-4">
                                <BookOpen className="w-6 h-6 text-primary"/>
                                <div>
                                    <p className="font-semibold">Unidad {unit.unit}: {unit.title}</p>
                                </div>
                            </div>
                            <Badge variant={unit.status === 'completado' ? 'default' : unit.status === 'en_progreso' ? 'outline' : 'secondary'}>
                                {unit.status === 'completado' ? 'Completado' : unit.status === 'en_progreso' ? 'En Progreso' : 'Pendiente'}
                            </Badge>
                        </div>
                     ))}
                </CardContent>
            </Card>
        </TabsContent>
        
        <TabsContent value="resources">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Recursos de Aprendizaje</CardTitle>
                        <CardDescription>Material de apoyo, guías y enlaces para la clase.</CardDescription>
                    </div>
                     <Button>
                        <Upload className="mr-2 h-4 w-4" />
                        Subir Recurso
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                    {resources.map((resource: any) => {
                        const Icon = resource.icon;
                        return (
                            <div key={resource.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                                <div className="flex items-center gap-4">
                                    <Icon className="w-6 h-6 text-primary" />
                                    <p className="font-medium">{resource.title}</p>
                                </div>
                                <Button variant="outline" size="icon">
                                    <Download className="h-4 w-4" />
                                    <span className="sr-only">Descargar</span>
                                </Button>
                            </div>
                        )
                    })}
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
