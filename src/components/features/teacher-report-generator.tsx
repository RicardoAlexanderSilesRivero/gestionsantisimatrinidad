"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { getPerformanceSummary } from "@/actions/generate-summary";
import { Wand2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "../ui/scroll-area";

const formSchema = z.object({
  studentName: z.string().min(2, "El nombre es requerido."),
  strengths: z.string().min(10, "Describa al menos una fortaleza."),
  areasForImprovement: z.string().min(10, "Describa al menos un área de mejora."),
  overallPerformance: z.string().min(5, "Describa el rendimiento general."),
  teacherNotes: z.string().optional(),
});

export default function TeacherReportGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState("");
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: "",
      strengths: "",
      areasForImprovement: "",
      overallPerformance: "",
      teacherNotes: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSummary("");
    const result = await getPerformanceSummary(values);
    setIsLoading(false);
    if (result.success && result.summary) {
      setSummary(result.summary);
      toast({
        title: "Informe Generado",
        description: `Se ha creado el resumen para ${values.studentName}.`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error al generar informe",
        description: result.error,
      });
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Generador de Informes</CardTitle>
          <CardDescription>
            Complete los campos para generar un resumen de rendimiento personalizado para un estudiante.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="studentName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre del Estudiante</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: Alex Gómez" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="strengths"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fortalezas</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Ej: Excelente participación, resolución creativa de problemas..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="areasForImprovement"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Áreas de Mejora</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Ej: Necesita mejorar la organización de sus apuntes, gestión del tiempo en exámenes..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="overallPerformance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rendimiento General</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: Satisfactorio, Bueno, Excelente" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="teacherNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Notas Adicionales (Opcional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Cualquier otro comentario relevante..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Generar Resumen
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Resumen Generado</CardTitle>
          <CardDescription>
            Aquí aparecerá el informe personalizado generado por la IA.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <ScrollArea className="h-full w-full rounded-md border bg-secondary p-4">
             {isLoading ? (
                 <div className="flex items-center justify-center h-full text-muted-foreground">
                    <Loader2 className="h-6 w-6 animate-spin mr-2" />
                    Generando...
                 </div>
             ) : summary ? (
                <pre className="whitespace-pre-wrap font-sans text-sm">
                  {summary}
                </pre>
             ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground text-center">
                    <p>El resumen aparecerá aquí una vez generado.</p>
                </div>
             )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
