import { useEffect } from "react"
import { Helmet } from "@/components/Helmet"
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import { AppointmentsTemplate } from "../components/templates/AppointmentsTemplate"
import { Appointment } from "../types"
import { fetchAppointments } from "../redux/appointmentsSaga"

export function AppointmentsPage() {
  const dispatch = useAppDispatch()
  const { appointments, isLoading } = useAppSelector(
    (state) => state.appointments || { appointments: [], isLoading: false }
  )

  useEffect(() => {
    dispatch(fetchAppointments())
  }, [dispatch])

  const displayAppointments = appointments

  return (
    <>
      <Helmet title="Citas | CRM" description="Gestión de citas" />
      <div className="p-6 h-full flex flex-col">
        <AppointmentsTemplate
          appointments={displayAppointments}
          isLoading={isLoading}
        />
      </div>
    </>
  )
}

