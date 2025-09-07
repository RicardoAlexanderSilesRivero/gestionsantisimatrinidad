
"use client";

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, BookOpen, FileText, Link as LinkIcon, Download, Upload, PlusCircle, Edit, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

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
        { unit: 1, title: 'Introducción a la Cinemática', status: 'completado', description: 'Estudio de los conceptos básicos del movimiento, velocidad y aceleración.' },
        { unit: 2, title: 'Dinámica y Leyes de Newton', status: 'en_progreso', description: 'Análisis de las fuerzas y las tres leyes de Newton que rigen el movimiento de los cuerpos.' },
        { unit: 3, title: 'Trabajo, Energía y Potencia', status: 'pendiente', description: '' },
        { unit: 4, title: 'Termodinámica', status: 'pendiente', description: '' },
    ],
    resources: [
        { id: 1, type: 'pdf', title: 'Guía de Laboratorio N°1.pdf', url: '#' },
        { id: 2, type: 'link', title: 'Video sobre Leyes de Newton', url: 'https://youtube.com' },
        { id: 3, type: 'pdf', title: 'Ejercicios Propuestos - Tema 2.pdf', url: '#' },
    ]
  }
};

type PlanUnit = {
  unit: number;
  title: string;
  status: 'completado' | 'en_progreso' | 'pendiente';
  description: string;
};

type Resource = {
  id: number;
  type: 'pdf' | 'link' | 'video';
  title: string;
  url: string;
};


export default function ClassManagementPage() {
  const params = useParams();
  const router = useRouter();
  const classId = params.classId as string;
  
  const [classData, setClassData] = useState(mockClassesData[classId]);

  // Plan State
  const [plan, setPlan] = useState<PlanUnit[]>(classData?.plan || []);
  const [isAddUnitModalOpen, setIsAddUnitModalOpen] = useState(false);
  const [newUnit, setNewUnit] = useState({ title: '', description: '', status: 'pendiente' as PlanUnit['status'] });
  const [isEditUnitModalOpen, setIsEditUnitModalOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<PlanUnit | null>(null);

  // Resources State
  const [resources, setResources] = useState<Resource[]>(classData?.resources || []);
  const [isAddResourceModalOpen, setIsAddResourceModalOpen] = useState(false);
  const [newResource, setNewResource] = useState({ title: '', type: 'pdf' as Resource['type'], url: '' });
  const [isEditResourceModalOpen, setIsEditResourceModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);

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

  const { name, course, students } = classData;

  const handleStatusChange = (unitNumber: number, newStatus: PlanUnit['status']) => {
    setPlan(plan.map(u => u.unit === unitNumber ? { ...u, status: newStatus } : u));
  };
  
  const handleAddUnit = () => {
      if (!newUnit.title) return;
      const newUnitData: PlanUnit = {
          unit: plan.length > 0 ? Math.max(...plan.map(u => u.unit)) + 1 : 1,
          title: newUnit.title,
          description: newUnit.description,
          status: newUnit.status,
      };
      setPlan([...plan, newUnitData]);
      setNewUnit({ title: '', description: '', status: 'pendiente' });
      setIsAddUnitModalOpen(false);
  };

  const openEditUnitModal = (unit: PlanUnit) => {
    setEditingUnit(unit);
    setIsEditUnitModalOpen(true);
  };
  
  const handleEditUnit = () => {
    if (!editingUnit) return;
    setPlan(plan.map(u => u.unit === editingUnit.unit ? editingUnit : u));
    setEditingUnit(null);
    setIsEditUnitModalOpen(false);
  };

  const handleDeleteUnit = (unitNumber: number) => {
      setPlan(plan.filter(u => u.unit !== unitNumber));
  };

  const handleAddResource = () => {
      if (!newResource.title || (!newResource.url && newResource.type !== 'pdf')) return;
      const newResourceData: Resource = {
          id: resources.length > 0 ? Math.max(...resources.map(r => r.id)) + 1 : 1,
          title: newResource.title,
          type: newResource.type,
          url: newResource.url,
      };
      setResources([...resources, newResourceData]);
      setNewResource({ title: '', type: 'pdf', url: '' });
      setIsAddResourceModalOpen(false);
  };

  const openEditResourceModal = (resource: Resource) => {
      setEditingResource(resource);
      setIsEditResourceModalOpen(true);
  }
  
  const handleEditResource = () => {
      if (!editingResource) return;
      setResources(resources.map(r => r.id === editingResource.id ? editingResource : r));
      setEditingResource(null);
      setIsEditResourceModalOpen(false);
  }

  const handleDeleteResource = (resourceId: number) => {
      setResources(resources.filter(r => r.id !== resourceId));
  }


  const getResourceIcon = (type: Resource['type']) => {
    switch (type) {
        case 'pdf': return FileText;
        case 'link': return LinkIcon;
        case 'video': return LinkIcon;
        default: return FileText;
    }
  }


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

      <Tabs defaultValue="plan" className="w-full">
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
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Plan de Estudios</CardTitle>
                        <CardDescription>Progreso de las unidades temáticas de la materia.</CardDescription>
                    </div>
                     <Dialog open={isAddUnitModalOpen} onOpenChange={setIsAddUnitModalOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Agregar Unidad
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Agregar Nueva Unidad</DialogTitle>
                                <DialogDescription>
                                    Complete los detalles de la nueva unidad para agregarla al plan de estudios.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="unit-title" className="text-right">Título</Label>
                                    <Input
                                        id="unit-title"
                                        value={newUnit.title}
                                        onChange={(e) => setNewUnit({ ...newUnit, title: e.target.value })}
                                        className="col-span-3"
                                        placeholder="Ej. Unidad 5: Termodinámica"
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-start gap-4">
                                    <Label htmlFor="unit-description" className="text-right pt-2">Descripción</Label>
                                    <Textarea
                                        id="unit-description"
                                        value={newUnit.description}
                                        onChange={(e) => setNewUnit({ ...newUnit, description: e.target.value })}
                                        className="col-span-3"
                                        placeholder="Agregue una breve descripción de la unidad..."
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                     <Label htmlFor="unit-status" className="text-right">Estado</Label>
                                     <Select
                                        value={newUnit.status}
                                        onValueChange={(value: PlanUnit['status']) => setNewUnit({ ...newUnit, status: value })}
                                     >
                                        <SelectTrigger className="col-span-3">
                                            <SelectValue placeholder="Seleccionar Estado" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pendiente">Pendiente</SelectItem>
                                            <SelectItem value="en_progreso">En Progreso</SelectItem>
                                            <SelectItem value="completado">Completado</SelectItem>
                                        </SelectContent>
                                     </Select>
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                  <Button variant="outline">Cancelar</Button>
                                </DialogClose>
                                <Button onClick={handleAddUnit}>Guardar Unidad</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent className="space-y-2">
                     {plan.map((unit: PlanUnit) => (
                        <Collapsible key={unit.unit} className="border-b last:border-b-0 group">
                            <div className="flex items-center justify-between p-4">
                                <div className="flex items-center gap-4">
                                    <BookOpen className="w-6 h-6 text-primary"/>
                                    <CollapsibleTrigger asChild>
                                        <div className="cursor-pointer">
                                          <p className="font-semibold hover:underline">Unidad {unit.unit}: {unit.title}</p>
                                        </div>
                                    </CollapsibleTrigger>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Select value={unit.status} onValueChange={(value: PlanUnit['status']) => handleStatusChange(unit.unit, value)}>
                                        <SelectTrigger className="w-[150px]">
                                            <SelectValue placeholder="Estado" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pendiente">Pendiente</SelectItem>
                                            <SelectItem value="en_progreso">En Progreso</SelectItem>
                                            <SelectItem value="completado">Completado</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Button variant="ghost" size="icon" onClick={() => openEditUnitModal(unit)}>
                                            <Edit className="h-4 w-4" />
                                            <span className="sr-only">Editar</span>
                                        </Button>
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                                    <Trash2 className="h-4 w-4" />
                                                    <span className="sr-only">Eliminar</span>
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        Esta acción no se puede deshacer. Esto eliminará permanentemente la unidad
                                                        <span className="font-bold">"{unit.title}"</span> del plan de estudios.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleDeleteUnit(unit.unit)}>
                                                        Continuar
                                                    </AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </div>
                                </div>
                            </div>
                            <CollapsibleContent className="px-4 pb-4">
                                <div className="space-y-2 p-4 bg-secondary rounded-lg">
                                  <Label htmlFor={`desc-${unit.unit}`} className="font-semibold">Descripción Detallada</Label>
                                  <p className="text-sm text-muted-foreground">{unit.description || 'No hay descripción para esta unidad.'}</p>
                                </div>
                            </CollapsibleContent>
                        </Collapsible>
                     ))}
                </CardContent>
            </Card>
            
            <Dialog open={isEditUnitModalOpen} onOpenChange={setIsEditUnitModalOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Editar Unidad</DialogTitle>
                        <DialogDescription>
                            Modifique los detalles de la unidad y guarde los cambios.
                        </DialogDescription>
                    </DialogHeader>
                    {editingUnit && (
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="edit-unit-title" className="text-right">Título</Label>
                                <Input
                                    id="edit-unit-title"
                                    value={editingUnit.title}
                                    onChange={(e) => setEditingUnit({ ...editingUnit, title: e.target.value })}
                                    className="col-span-3"
                                />
                            </div>
                            <div className="grid grid-cols-4 items-start gap-4">
                                <Label htmlFor="edit-unit-description" className="text-right pt-2">Descripción</Label>
                                <Textarea
                                    id="edit-unit-description"
                                    value={editingUnit.description}
                                    onChange={(e) => setEditingUnit({ ...editingUnit, description: e.target.value })}
                                    className="col-span-3"
                                />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="edit-unit-status" className="text-right">Estado</Label>
                                <Select
                                    value={editingUnit.status}
                                    onValueChange={(value: PlanUnit['status']) => setEditingUnit({ ...editingUnit, status: value })}
                                >
                                    <SelectTrigger className="col-span-3">
                                        <SelectValue placeholder="Seleccionar Estado" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="pendiente">Pendiente</SelectItem>
                                        <SelectItem value="en_progreso">En Progreso</SelectItem>
                                        <SelectItem value="completado">Completado</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    )}
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsEditUnitModalOpen(false)}>Cancelar</Button>
                        <Button onClick={handleEditUnit}>Guardar Cambios</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </TabsContent>
        
        <TabsContent value="resources">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Recursos de Aprendizaje</CardTitle>
                        <CardDescription>Material de apoyo, guías y enlaces para la clase.</CardDescription>
                    </div>
                     <Dialog open={isAddResourceModalOpen} onOpenChange={setIsAddResourceModalOpen}>
                        <DialogTrigger asChild>
                             <Button>
                                <Upload className="mr-2 h-4 w-4" />
                                Subir Recurso
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Subir Nuevo Recurso</DialogTitle>
                                <DialogDescription>Complete el formulario para agregar un nuevo recurso.</DialogDescription>
                            </DialogHeader>
                             <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="resource-title" className="text-right">Título</Label>
                                    <Input
                                        id="resource-title"
                                        value={newResource.title}
                                        onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
                                        className="col-span-3"
                                        placeholder="Ej: Guía de Ejercicios"
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                     <Label htmlFor="resource-type" className="text-right">Tipo</Label>
                                     <Select
                                        value={newResource.type}
                                        onValueChange={(value: Resource['type']) => setNewResource({ ...newResource, type: value })}
                                     >
                                        <SelectTrigger className="col-span-3">
                                            <SelectValue placeholder="Seleccionar Tipo" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pdf">PDF</SelectItem>
                                            <SelectItem value="link">Enlace</SelectItem>
                                            <SelectItem value="video">Video</SelectItem>
                                        </SelectContent>
                                     </Select>
                                </div>
                                {newResource.type === 'link' || newResource.type === 'video' ? (
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="resource-url" className="text-right">URL</Label>
                                        <Input
                                            id="resource-url"
                                            value={newResource.url}
                                            onChange={(e) => setNewResource({ ...newResource, url: e.target.value })}
                                            className="col-span-3"
                                            placeholder="https://ejemplo.com/recurso"
                                        />
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="resource-file" className="text-right">Archivo</Label>
                                        <Input
                                            id="resource-file"
                                            type="file"
                                            className="col-span-3"
                                        />
                                    </div>
                                )}
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                  <Button variant="outline">Cancelar</Button>
                                </DialogClose>
                                <Button onClick={handleAddResource}>Guardar Recurso</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                    {resources.map((resource) => {
                        const Icon = getResourceIcon(resource.type);
                        const isLink = resource.type === 'link' || resource.type === 'video';

                        return (
                            <div key={resource.id} className="group flex items-center justify-between p-4 rounded-lg bg-secondary">
                                <div className="flex items-center gap-4">
                                    <Icon className="w-6 h-6 text-primary" />
                                    <p className="font-medium">{resource.title}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    {isLink ? (
                                        <a href={resource.url} target="_blank" rel="noopener noreferrer">
                                            <Button variant="outline" size="sm">
                                                Abrir Enlace
                                                <LinkIcon className="ml-2 h-4 w-4" />
                                            </Button>
                                        </a>
                                    ) : (
                                        <Button variant="outline" size="icon">
                                            <Download className="h-4 w-4" />
                                            <span className="sr-only">Descargar</span>
                                        </Button>
                                    )}
                                     <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Button variant="ghost" size="icon" onClick={() => openEditResourceModal(resource)}>
                                            <Edit className="h-4 w-4" />
                                            <span className="sr-only">Editar</span>
                                        </Button>
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                                    <Trash2 className="h-4 w-4" />
                                                    <span className="sr-only">Eliminar</span>
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        Esta acción no se puede deshacer. Esto eliminará permanentemente el recurso 
                                                        <span className="font-bold"> "{resource.title}"</span>.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleDeleteResource(resource.id)}>
                                                        Continuar
                                                    </AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                    </div>
                </CardContent>
            </Card>

             <Dialog open={isEditResourceModalOpen} onOpenChange={setIsEditResourceModalOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Editar Recurso</DialogTitle>
                        <DialogDescription>Modifique los detalles del recurso y guarde los cambios.</DialogDescription>
                    </DialogHeader>
                    {editingResource && (
                         <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="edit-resource-title" className="text-right">Título</Label>
                                <Input
                                    id="edit-resource-title"
                                    value={editingResource.title}
                                    onChange={(e) => setEditingResource({ ...editingResource, title: e.target.value })}
                                    className="col-span-3"
                                />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="edit-resource-type" className="text-right">Tipo</Label>
                                    <Select
                                    value={editingResource.type}
                                    onValueChange={(value: Resource['type']) => setEditingResource({...editingResource, type: value})}
                                    >
                                    <SelectTrigger className="col-span-3">
                                        <SelectValue placeholder="Seleccionar Tipo" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="pdf">PDF</SelectItem>
                                        <SelectItem value="link">Enlace</SelectItem>
                                        <SelectItem value="video">Video</SelectItem>
                                    </SelectContent>
                                    </Select>
                            </div>
                            {editingResource.type === 'link' || editingResource.type === 'video' ? (
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="edit-resource-url" className="text-right">URL</Label>
                                    <Input
                                        id="edit-resource-url"
                                        value={editingResource.url}
                                        onChange={(e) => setEditingResource({ ...editingResource, url: e.target.value })}
                                        className="col-span-3"
                                    />
                                </div>
                            ) : (
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="edit-resource-file" className="text-right">Archivo</Label>
                                    <Input
                                        id="edit-resource-file"
                                        type="file"
                                        className="col-span-3"
                                    />
                                </div>
                            )}
                        </div>
                    )}
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsEditResourceModalOpen(false)}>Cancelar</Button>
                        <Button onClick={handleEditResource}>Guardar Cambios</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </TabsContent>
      </Tabs>
    </div>
  );
}

    