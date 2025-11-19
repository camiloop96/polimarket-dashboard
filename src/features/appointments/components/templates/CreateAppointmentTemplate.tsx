import { useNavigate } from "react-router-dom"
import { AppointmentForm } from "../organisms/AppointmentForm"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface CreateAppointmentTemplateProps {
  onSubmit: (data: any) => void
  isLoading?: boolean
}

export function CreateAppointmentTemplate({
  onSubmit,
  isLoading,
}: CreateAppointmentTemplateProps) {
  const navigate = useNavigate()

  const handleCancel = () => {
    navigate("/appointments")
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Nueva Cita</h1>
        <p className="text-muted-foreground mt-2">
          Completa los datos para agendar una nueva cita
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Información de la Cita</CardTitle>
          <CardDescription>
            Los campos marcados con <span className="text-destructive">*</span> son obligatorios
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AppointmentForm
            onSubmit={onSubmit}
            onCancel={handleCancel}
            isLoading={isLoading}
          />
        </CardContent>
      </Card>
    </div>
  )
}
