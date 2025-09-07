
"use client";

import { useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Building, MessageSquare, PlusCircle, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRole } from '@/context/role-provider';
import { Textarea } from '@/components/ui/textarea';

const MOCK_DATA: Record<string, any> = {
    "institucional": {
        title: "Santísima Trinidad",
        description: "Comunicados oficiales de la institución.",
        icon: Building,
        messages: [
            { id: 1, author: "Dirección Académica", avatar: "DA", date: "Hace 1 día", content: "Se les recuerda a los padres de familia que la reunión trimestral se llevará a cabo el próximo viernes a las 18:00 hrs en el salón de actos. Su asistencia es de suma importancia." },
            { id: 2, author: "Administración", avatar: "AD", date: "Hace 3 días", content: "El día de mañana, por motivos de fumigación general, las clases serán suspendidas. Se reanudarán las actividades el día lunes en el horario habitual." },
        ]
    },
    "matematicas": {
        title: "Matemáticas",
        description: "Anuncios y recordatorios de la materia.",
        icon: BookOpen,
        messages: [
            { id: 1, author: "Prof. Inés Palma", avatar: "IP", date: "Hace 2 horas", content: "Chicos, no olviden que la fecha límite para la entrega del práctico de geometría es este viernes. ¡No lo dejen para última hora! Cualquier duda, pueden consultarme en el aula." },
            { id: 2, author: "Prof. Inés Palma", avatar: "IP", date: "Hace 5 días", content: "Les comparto un enlace con ejercicios adicionales de álgebra para que puedan practicar para el examen de la próxima semana: [enlace]. ¡Mucho éxito!" },
        ]
    },
     "fisica": {
        title: "Física",
        description: "Anuncios y recordatorios de la materia.",
        icon: BookOpen,
        messages: [
            { id: 1, author: "Prof. Alberto Ríos", avatar: "AR", date: "Hace 1 día", content: "El laboratorio de la próxima semana se centrará en la ley de Ohm. Por favor, revisen la guía que dejé en la fotocopiadora." },
        ]
    },
    "quimica": {
        title: "Química",
        description: "Anuncios y recordatorios de la materia.",
        icon: BookOpen,
        messages: [
            { id: 1, author: "Prof. Sara Connor", avatar: "SC", date: "Hace 3 horas", content: "Recuerden traer sus batas de laboratorio para la práctica de mañana sobre reacciones ácido-base." },
        ]
    },
    "ingles": {
        title: "Inglés",
        description: "Anuncios y recordatorios de la materia.",
        icon: BookOpen,
        messages: [
            { id: 1, author: "Prof. John Smith", avatar: "JS", date: "Hace 2 días", content: "The oral presentations for this unit will be next Tuesday. Please check the schedule and be prepared." },
        ]
    },
};


export default function ChannelPage() {
    const params = useParams();
    const { role } = useRole();
    const channelId = params.channelId as string;
    const channelData = MOCK_DATA[channelId];

    if (!channelData) {
        // Fallback for subjects without specific mock data
        const fallbackTitle = channelId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        return (
             <div className="space-y-6">
                <div className="flex items-center gap-4">
                   <Link href="/dashboard/comunicados">
                     <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                     </Button>
                   </Link>
                   <div>
                     <h1 className="text-3xl font-bold font-headline">{fallbackTitle}</h1>
                     <p className="text-muted-foreground">Anuncios y recordatorios de la materia.</p>
                   </div>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Historial de Comunicados</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-center text-muted-foreground py-12">
                            <p>No hay comunicados en este canal todavía.</p>
                        </div>
                    </CardContent>
                     {role === 'teacher' && (
                        <CardFooter className="pt-6 border-t flex flex-col items-start gap-2">
                            <h3 className="font-semibold">Nuevo Comunicado</h3>
                            <div className="w-full relative">
                                <Textarea placeholder="Escribe tu mensaje aquí..." className="pr-24" rows={3}/>
                                <Button className="absolute right-3 bottom-3" size="icon">
                                    <Send className="h-5 w-5"/>
                                    <span className="sr-only">Enviar</span>
                                </Button>
                            </div>
                        </CardFooter>
                    )}
                </Card>
            </div>
        )
    }
    
    const { title, description, icon: Icon, messages } = channelData;
    
    // The teacher can only post messages in subject channels
    const canTeacherPost = role === 'teacher' && channelId !== 'institucional';

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
               <Link href="/dashboard/comunicados">
                 <Button variant="outline" size="icon">
                    <ArrowLeft className="h-4 w-4" />
                 </Button>
               </Link>
               <div>
                 <h1 className="text-3xl font-bold font-headline">{title}</h1>
                 <p className="text-muted-foreground">{description}</p>
               </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Historial de Comunicados</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {messages.length > 0 ? (
                        messages.map((msg: any) => (
                           <div key={msg.id} className="flex items-start gap-4 p-4 rounded-lg bg-secondary">
                                <Avatar className="border">
                                    <AvatarFallback>{msg.avatar}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="font-semibold text-primary">{msg.author}</p>
                                        <p className="text-xs text-muted-foreground">{msg.date}</p>
                                    </div>
                                    <p className="text-sm">{msg.content}</p>
                                </div>
                           </div>
                        ))
                    ) : (
                        <div className="text-center text-muted-foreground py-12">
                            <p>No hay comunicados en este canal todavía.</p>
                        </div>
                    )}
                </CardContent>
                {canTeacherPost && (
                    <CardFooter className="pt-6 border-t flex flex-col items-start gap-2">
                        <h3 className="font-semibold">Nuevo Comunicado</h3>
                        <div className="w-full relative">
                            <Textarea placeholder="Escribe tu mensaje aquí..." className="pr-24" rows={3}/>
                            <Button className="absolute right-3 bottom-3" size="icon">
                                <Send className="h-5 w-5"/>
                                <span className="sr-only">Enviar</span>
                            </Button>
                        </div>
                    </CardFooter>
                )}
            </Card>
        </div>
    );
}
