import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center py-12 bg-secondary">
        <div className="mx-auto w-[380px] space-y-6">
          <div className="space-y-2 text-center">
             <div className="flex justify-center items-center gap-3">
                <GraduationCap className="h-10 w-10 text-primary" />
                <h1 className="text-4xl font-bold font-headline">Santísima Trinidad</h1>
             </div>
            <p className="text-balance text-muted-foreground">
              La plataforma integral para la comunidad escolar.
            </p>
          </div>
          <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="text-2xl">Iniciar Sesión</CardTitle>
                <CardDescription>Ingresa tus credenciales para acceder a tu panel.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="nombre@ejemplo.com"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Contraseña</Label>
                    <Link
                      href="#"
                      className="ml-auto inline-block text-sm text-primary hover:underline"
                    >
                      ¿Olvidaste tu contraseña?
                    </Link>
                  </div>
                  <Input id="password" type="password" required />
                </div>
                <Button type="submit" className="w-full font-semibold" asChild>
                  <Link href="/dashboard">Entrar</Link>
                </Button>
                <Button variant="outline" className="w-full">
                  Iniciar Sesión con Google
                </Button>
              </div>
              <div className="mt-4 text-center text-sm">
                ¿No tienes una cuenta?{' '}
                <Link href="#" className="underline text-primary">
                  Regístrate
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="hidden bg-muted lg:block">
        <Image
          src="https://picsum.photos/1200/1800"
          alt="Estudiantes sonriendo en un aula"
          data-ai-hint="classroom students"
          width="1200"
          height="1800"
          className="h-full w-full object-cover dark:brightness-[0.3]"
        />
      </div>
    </div>
  );
}
