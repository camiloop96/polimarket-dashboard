import { Helmet } from "@/components/Helmet"

export function PatientsPage() {
  return (
    <>
      <Helmet title="Pacientes | CRM" description="Gestión de pacientes" />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Pacientes</h1>
        <p className="text-muted-foreground">Registro y búsqueda de pacientes en construcción</p>
      </div>
    </>
  )
}

