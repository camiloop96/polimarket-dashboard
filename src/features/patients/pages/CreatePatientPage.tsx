import { Helmet } from "@/components/Helmet"

export function CreatePatientPage() {
  return (
    <>
      <Helmet title="Crear Paciente | CRM" description="Crear nuevo paciente" />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Crear Paciente</h1>
        <p className="text-muted-foreground">Formulario de creación de pacientes en construcción</p>
      </div>
    </>
  )
}

