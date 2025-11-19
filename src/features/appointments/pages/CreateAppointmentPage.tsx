import { Helmet } from "@/components/Helmet"
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import { CreateAppointmentTemplate } from "../components/templates/CreateAppointmentTemplate"
import { createAppointment } from "../redux/appointmentsSaga"
import { CreateAppointmentDto } from "../types"

export function CreateAppointmentPage() {
  const dispatch = useAppDispatch()
  const isLoading = useAppSelector((state) => state.appointments?.isLoading || false)

  const handleSubmit = (data: CreateAppointmentDto) => {
    dispatch(createAppointment(data))
  }

  return (
    <>
      <Helmet title="Crear Cita | CRM" description="Crear nueva cita" />
      <div className="p-6">
        <CreateAppointmentTemplate
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
      </div>
    </>
  )
}
