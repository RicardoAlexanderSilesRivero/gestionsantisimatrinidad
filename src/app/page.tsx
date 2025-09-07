import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-secondary">
      <div className="mx-auto w-[380px] space-y-6">
        <div className="space-y-2 text-center">
            <div className="flex justify-center items-center gap-3">
            <Image src="/logo.png" alt="Santísima Trinidad Logo" width={40} height={40} />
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
                <Label htmlFor="username">Usuario</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="ingrese-su-usuario"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input id="password" type="password" required />
              </div>
              <Button type="submit" className="w-full font-semibold" asChild>
                <Link href="/dashboard">Entrar</Link>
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
  );
}
