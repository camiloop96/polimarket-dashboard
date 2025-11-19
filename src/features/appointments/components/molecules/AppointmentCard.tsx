import { Appointment } from "../../types"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Clock } from "lucide-react"

interface AppointmentCardProps {
  appointment: Appointment
  onClick: () => void
}

const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-300 hover:bg-yellow-200",
  confirmed: "bg-green-100 text-green-800 border-green-300 hover:bg-green-200",
  completed: "bg-blue-100 text-blue-800 border-blue-300 hover:bg-blue-200",
  cancelled: "bg-red-100 text-red-800 border-red-300 hover:bg-red-200",
}

const STATUS_LABELS = {
  pending: "Pendiente",
  confirmed: "Confirmada",
  completed: "Completada",
  cancelled: "Cancelada",
}

export function AppointmentCard({ appointment, onClick }: AppointmentCardProps) {
  const patientName = appointment.patient
    ? `${appointment.patient.firstName} ${appointment.patient.lastName}`
    : "Paciente desconocido"

  const statusColor = STATUS_COLORS[appointment.status] || STATUS_COLORS.pending

  return (
    <div
      onClick={onClick}
      className={cn(
        "p-2 rounded border cursor-pointer transition-colors text-xs",
        statusColor
      )}
    >
      <div className="font-semibold truncate mb-1">{patientName}</div>
      <div className="flex items-center gap-1 text-xs opacity-90 mb-1">
        <Clock className="h-3 w-3" />
        <span>{appointment.time}</span>
      </div>
      {appointment.serviceType && (
        <div className="text-xs opacity-75 truncate mb-1">
          {appointment.serviceType}
        </div>
      )}
      <Badge
        variant="outline"
        className={cn(
          "text-xs px-1 py-0 h-4",
          appointment.status === "pending" && "border-yellow-500 text-yellow-700",
          appointment.status === "confirmed" && "border-green-500 text-green-700",
          appointment.status === "completed" && "border-blue-500 text-blue-700",
          appointment.status === "cancelled" && "border-red-500 text-red-700"
        )}
      >
        {STATUS_LABELS[appointment.status]}
      </Badge>
    </div>
  )
}

