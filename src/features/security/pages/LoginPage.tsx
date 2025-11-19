import { Helmet } from "@/components/Helmet"

export function LoginPage() {
  return (
    <>
      <Helmet title="Login | CRM" description="Iniciar sesión" />
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Login</h1>
          <p className="text-muted-foreground">Página de login en construcción</p>
        </div>
      </div>
    </>
  )
}

