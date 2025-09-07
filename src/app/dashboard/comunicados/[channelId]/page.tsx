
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
        description: "Anuncios y recordatorios de la Prof. Inés.",
        icon: BookOpen,
        messages: [
            { id: 1, author: "Prof. Inés Palma", avatar: "IP", date: "Hace 2 horas", content: "Chicos, no olviden que la fecha límite para la entrega del práctico de geometría es este viernes. ¡No lo dejen para última hora! Cualquier duda, pueden consultarme en el aula." },
            { id: 2, author: "Prof. Inés Palma", avatar: "IP", date: "Hace 5 días", content: "Les comparto un enlace con ejercicios adicionales de álgebra para que puedan practicar para el examen de la próxima semana: [enlace]. ¡Mucho éxito!" },
        ]
    },
     "literatura": {
        title: "Literatura",
        description: "Lecturas recomendadas y tareas.",
        icon: BookOpen,
        messages: [
            { id: 1, author: "Prof. Ricardo Montes", avatar: "RM", date: "Hace 6 horas", content: "Para la próxima clase, por favor leer los primeros dos capítulos de 'Cien Años de Soledad'. Realizaremos un control de lectura al iniciar la sesión." },
        ]
    },
};


export default function ChannelPage() {
    const params = useParams();
    const { role } = useRole();
    const channelId = params.channelId as string;
    const channelData = MOCK_DATA[channelId];

    if (!channelData) {
        return (
            <div className="text-center">
                <p>Canal de comunicación no encontrado.</p>
                <Link href="/dashboard/comunicados">
                   <Button variant="link">Volver a Comunicados</Button>
                </Link>
            </div>
        )
    }
    
    const { title, description, icon: Icon, messages } = channelData;
    
    // El profesor solo puede enviar mensajes a los canales de materia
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

