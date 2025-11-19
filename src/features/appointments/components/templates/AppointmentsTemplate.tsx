import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Calendar, ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { WeekCalendar } from "../organisms/WeekCalendar"
import { AppointmentFilters } from "../molecules/AppointmentFilters"
import { EmptyState } from "../molecules/EmptyState"
import { Appointment } from "../../types"
import { AppointmentDetailDialog } from "../organisms/AppointmentDetailDialog"
import { cn } from "@/lib/utils"

interface AppointmentsTemplateProps {
  appointments: Appointment[]
  isLoading?: boolean
  onDateChange?: (date: Date) => void
  onProfessionalFilter?: (professional: string) => void
  onStatusFilter?: (status: string) => void
}

type ViewType = "week" | "day" | "month"

export function AppointmentsTemplate({
  appointments,
  isLoading = false,
  onDateChange,
  onProfessionalFilter,
  onStatusFilter,
}: AppointmentsTemplateProps) {
  const navigate = useNavigate()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewType, setViewType] = useState<ViewType>("week")
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null)

  const goToToday = () => {
    const today = new Date()
    setCurrentDate(today)
    onDateChange?.(today)
  }

  const goToPrevious = () => {
    const newDate = new Date(currentDate)
    if (viewType === "week") {
      newDate.setDate(newDate.getDate() - 7)
    } else if (viewType === "day") {
      newDate.setDate(newDate.getDate() - 1)
    } else {
      newDate.setMonth(newDate.getMonth() - 1)
    }
    setCurrentDate(newDate)
    onDateChange?.(newDate)
  }

  const goToNext = () => {
    const newDate = new Date(currentDate)
    if (viewType === "week") {
      newDate.setDate(newDate.getDate() + 7)
    } else if (viewType === "day") {
      newDate.setDate(newDate.getDate() + 1)
    } else {
      newDate.setMonth(newDate.getMonth() + 1)
    }
    setCurrentDate(newDate)
    onDateChange?.(newDate)
  }

  const formatDateRange = () => {
    if (viewType === "week") {
      const startOfWeek = new Date(currentDate)
      startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay())
      const endOfWeek = new Date(startOfWeek)
      endOfWeek.setDate(endOfWeek.getDate() + 6)
      return `${startOfWeek.toLocaleDateString("es-ES", {
        day: "numeric",
        month: "short",
      })} - ${endOfWeek.toLocaleDateString("es-ES", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}`
    } else if (viewType === "day") {
      return currentDate.toLocaleDateString("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    } else {
      return currentDate.toLocaleDateString("es-ES", {
        month: "long",
        year: "numeric",
      })
    }
  }

  const hasAppointments = appointments.length > 0

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Header del módulo */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Agenda / Calendario</h1>
          <p className="text-muted-foreground mt-1">
            {formatDateRange()}
          </p>
        </div>
        <Button onClick={() => navigate("/appointments/create")} size="lg">
          <Plus className="h-4 w-4 mr-2" />
          Crear cita
        </Button>
      </div>

      {/* Barra de acciones rápidas y filtros */}
      <Card className="p-4">
        <div className="flex flex-col gap-4">
          {/* Fila superior: Navegación y vista */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={goToPrevious}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={goToToday}>
                Hoy
              </Button>
              <Button variant="outline" size="sm" onClick={goToNext}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Select value={viewType} onValueChange={(v) => setViewType(v as ViewType)}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Día</SelectItem>
                  <SelectItem value="week">Semana</SelectItem>
                  <SelectItem value="month">Mes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Fila inferior: Filtros */}
          <AppointmentFilters
            onProfessionalChange={onProfessionalFilter}
            onStatusChange={onStatusFilter}
          />
        </div>
      </Card>

      {/* Contenido principal */}
      <div className="flex-1 overflow-hidden">
        {isLoading ? (
          <Card className="flex items-center justify-center h-full">
            <div className="text-center">
              <CalendarIcon className="h-8 w-8 animate-spin mx-auto mb-2 text-muted-foreground" />
              <p className="text-muted-foreground">Cargando citas...</p>
            </div>
          </Card>
        ) : hasAppointments ? (
          <WeekCalendar
            appointments={appointments}
            currentDate={currentDate}
            onAppointmentClick={setSelectedAppointment}
          />
        ) : (
          <EmptyState onCreateClick={() => navigate("/appointments/create")} />
        )}
      </div>

      {/* Modal de detalles de cita */}
      {selectedAppointment && (
        <AppointmentDetailDialog
          appointment={selectedAppointment}
          open={!!selectedAppointment}
          onClose={() => setSelectedAppointment(null)}
          onEdit={() => {
            navigate(`/appointments/${selectedAppointment.id}/edit`)
            setSelectedAppointment(null)
          }}
        />
      )}
    </div>
  )
}

