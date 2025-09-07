
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, BookOpen, Building, MessageSquare, Megaphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const communicationChannels = [
    { 
        id: "institucional",
        title: "Santísima Trinidad", 
        description: "Comunicados oficiales de la institución.", 
        icon: Building, 
        unread: 1,
        isGeneral: true 
    },
    { 
        id: "matematicas",
        title: "Matemáticas", 
        description: "Anuncios y recordatorios de la materia.", 
        icon: BookOpen, 
        unread: 2 
    },
    { 
        id: "fisica",
        title: "Física", 
        description: "Anuncios y recordatorios de la materia.", 
        icon: BookOpen, 
        unread: 0 
    },
    { 
        id: "quimica",
        title: "Química", 
        description: "Anuncios y recordatorios de la materia.", 
        icon: BookOpen, 
        unread: 1 
    },
    { 
        id: "biologia",
        title: "Biología", 
        description: "Anuncios y recordatorios de la materia.", 
        icon: BookOpen, 
        unread: 0 
    },
    { 
        id: "ciencias-sociales",
        title: "Ciencias Sociales", 
        description: "Anuncios y recordatorios de la materia.", 
        icon: BookOpen, 
        unread: 0 
    },
    { 
        id: "filosofia",
        title: "Filosofía", 
        description: "Anuncios y recordatorios de la materia.", 
        icon: BookOpen, 
        unread: 0 
    },
    { 
        id: "ingles",
        title: "Inglés", 
        description: "Anuncios y recordatorios de la materia.", 
        icon: BookOpen, 
        unread: 1 
    },
    { 
        id: "artes-plasticas-y-visuales",
        title: "Artes Plásticas y Visuales", 
        description: "Anuncios y recordatorios de la materia.", 
        icon: BookOpen, 
        unread: 0 
    },
    {
        id: "musica",
        title: "Música",
        description: "Anuncios y recordatorios de la materia.",
        icon: BookOpen,
        unread: 0
    },
    {
        id: "educacion-fisica",
        title: "Educación Física",
        description: "Anuncios y recordatorios de la materia.",
        icon: BookOpen,
        unread: 0
    }
];

export default function ComunicadosPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">Centro de Comunicados</h1>
        <p className="text-muted-foreground">
          Selecciona un canal para ver los anuncios y comunicados.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {communicationChannels.map((channel) => (
          <Link href={`/dashboard/comunicados/${channel.id}`} key={channel.id}>
            <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all duration-200">
              <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                  <div className={`p-3 rounded-full ${channel.isGeneral ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                    <channel.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{channel.title}</CardTitle>
                    <CardDescription>{channel.description}</CardDescription>
                  </div>
              </CardHeader>
              <CardContent className="flex-1 flex justify-between items-end">
                <div className="text-sm text-muted-foreground">
                    {channel.unread > 0 ? (
                        <Badge variant="default" className="text-base">{channel.unread} Nuevo{channel.unread > 1 && 's'}</Badge>
                    ): (
                        <p>No hay nuevos comunicados</p>
                    )}
                </div>
                <ArrowRight className="h-5 w-5 text-primary" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
