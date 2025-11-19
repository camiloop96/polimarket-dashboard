import { Appointment } from "../../types"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, Phone, Mail, FileText, Edit, CheckCircle, XCircle, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface AppointmentDetailDialogProps {
  appointment: Appointment
  open: boolean
  onClose: () => void
  onEdit: () => void
  onConfirm?: () => void
  onCancel?: () => void
  onDelete?: () => void
}

const STATUS_LABELS = {
  pending: "Pendiente",
  confirmed: "Confirmada",
  completed: "Completada",
  cancelled: "Cancelada",
}

const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-green-100 text-green-800",
  completed: "bg-blue-100 text-blue-800",
  cancelled: "bg-red-100 text-red-800",
}

export function AppointmentDetailDialog({
  appointment,
  open,
  onClose,
  onEdit,
  onConfirm,
  onCancel,
  onDelete,
}: AppointmentDetailDialogProps) {
  const patientName = appointment.patient
    ? `${appointment.patient.firstName} ${appointment.patient.lastName}`
    : "Paciente desconocido"

  const patientPhone = appointment.patient?.phone || "No disponible"

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl">Detalles de la Cita</DialogTitle>
            <Badge
              className={cn(
                STATUS_COLORS[appointment.status],
                "text-sm font-semibold"
              )}
            >
              {STATUS_LABELS[appointment.status]}
            </Badge>
          </div>
          <DialogDescription>
            Información completa de la cita agendada
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-6 py-4">
          {/* Información del paciente */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <User className="h-5 w-5" />
              Paciente
            </h3>
            <div className="flex flex-col gap-2 pl-7">
              <div className="text-sm">
                <span className="font-medium">Nombre: </span>
                {patientName}
              </div>
              <div className="text-sm flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Teléfono: </span>
                {patientPhone}
              </div>
            </div>
          </div>

          {/* Información de la cita */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Cita
            </h3>
            <div className="flex flex-col gap-2 pl-7">
              <div className="text-sm flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Fecha: </span>
                {formatDate(appointment.date)}
              </div>
              <div className="text-sm flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Hora: </span>
                {appointment.time} ({appointment.duration} min)
              </div>
              {appointment.serviceType && (
                <div className="text-sm">
                  <span className="font-medium">Servicio: </span>
                  {appointment.serviceType}
                </div>
              )}
              {appointment.assignedProfessional && (
                <div className="text-sm">
                  <span className="font-medium">Profesional: </span>
                  {appointment.assignedProfessional}
                </div>
              )}
            </div>
          </div>

          {/* Notas */}
          {appointment.notes && (
            <div className="flex flex-col gap-2">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Notas
              </h3>
              <div className="pl-7 text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                {appointment.notes}
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-2">
          <div className="flex gap-2 flex-1">
            {appointment.status === "pending" && onConfirm && (
              <Button
                variant="default"
                onClick={onConfirm}
                className="flex-1"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Confirmar
              </Button>
            )}
            {appointment.status !== "cancelled" && onCancel && (
              <Button
                variant="outline"
                onClick={onCancel}
                className="flex-1"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Cancelar Cita
              </Button>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onEdit}>
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
            {onDelete && (
              <Button variant="destructive" onClick={onDelete}>
                <Trash2 className="h-4 w-4 mr-2" />
                Eliminar
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

