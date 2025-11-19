import { useState, useEffect } from "react"
import { Calendar, Clock, AlertCircle, CheckCircle2, Loader2 } from "lucide-react"
import { Patient } from "@/features/patients/types"
import { PatientAutocomplete } from "../molecules/PatientAutocomplete"
import { appointmentsApi } from "../../api/appointments.api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface AppointmentFormData {
  patientId: string
  date: string
  time: string
  duration: number
  status: "pending" | "confirmed" | "completed" | "cancelled"
  serviceType: string
  assignedProfessional: string
  notes: string
}

interface AppointmentFormProps {
  onSubmit: (data: AppointmentFormData) => void
  onCancel: () => void
  isLoading?: boolean
}

const SERVICES = [
  "Consulta General",
  "Fisioterapia",
  "Odontología",
  "Pediatría",
  "Psicología",
  "Nutrición",
  "Otro",
]

const PROFESSIONALS = [
  "Dr. Juan Pérez",
  "Dra. María González",
  "Dr. Carlos Rodríguez",
  "Dra. Ana Martínez",
]

const DURATIONS = [
  { value: "15", label: "15 minutos" },
  { value: "30", label: "30 minutos" },
  { value: "45", label: "45 minutos" },
  { value: "60", label: "1 hora" },
  { value: "90", label: "1.5 horas" },
  { value: "120", label: "2 horas" },
]

const STATUSES = [
  { value: "pending", label: "Pendiente", variant: "secondary" },
  { value: "confirmed", label: "Confirmada", variant: "default" },
  { value: "completed", label: "Completada", variant: "outline" },
  { value: "cancelled", label: "Cancelada", variant: "destructive" },
] as const

export function AppointmentForm({
  onSubmit,
  onCancel,
  isLoading = false,
}: AppointmentFormProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    patientId: "",
    date: "",
    time: "",
    duration: 30,
    status: "pending",
    serviceType: "",
    assignedProfessional: "",
    notes: "",
  })

  const [errors, setErrors] = useState<
    Partial<Record<keyof AppointmentFormData, string>>
  >({})
  const [availability, setAvailability] = useState<{
    checking: boolean
    available: boolean | null
    message: string
  }>({
    checking: false,
    available: null,
    message: "",
  })

  useEffect(() => {
    if (formData.date && formData.time && formData.duration) {
      checkAvailability()
    }
  }, [formData.date, formData.time, formData.duration])

  const checkAvailability = async () => {
    setAvailability({ checking: true, available: null, message: "" })

    try {
      const result = await appointmentsApi.checkAvailability({
        date: formData.date,
        time: formData.time,
        duration: formData.duration,
      })

      if (result.available) {
        setAvailability({
          checking: false,
          available: true,
          message: "Horario disponible",
        })
      } else {
        setAvailability({
          checking: false,
          available: false,
          message: `Conflicto con ${result.conflictingAppointments?.length || 0} cita(s) existente(s)`,
        })
      }
    } catch (error) {
      setAvailability({
        checking: false,
        available: null,
        message: "Error al verificar disponibilidad",
      })
    }
  }

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof AppointmentFormData, string>> = {}

    if (!formData.patientId) {
      newErrors.patientId = "Selecciona un paciente"
    }
    if (!formData.date) {
      newErrors.date = "La fecha es obligatoria"
    } else {
      const selectedDate = new Date(formData.date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (selectedDate < today) {
        newErrors.date = "La fecha no puede ser en el pasado"
      }
    }
    if (!formData.time) {
      newErrors.time = "La hora es obligatoria"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) {
      return
    }

    if (availability.available === false) {
      alert("El horario seleccionado no está disponible. Por favor elige otro.")
      return
    }

    onSubmit(formData)
  }

  const handlePatientSelect = (patient: Patient) => {
    setFormData({ ...formData, patientId: patient.id })
    setErrors({ ...errors, patientId: undefined })
  }

  const handlePatientClear = () => {
    setFormData({ ...formData, patientId: "" })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-3xl">
      {/* Paciente */}
      <PatientAutocomplete
        value={formData.patientId}
        onSelect={handlePatientSelect}
        onClear={handlePatientClear}
        error={errors.patientId}
      />

      {/* Fecha y Hora */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="date">
            Fecha <span className="text-destructive">*</span>
          </Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              min={new Date().toISOString().split("T")[0]}
              className={cn("pl-10", errors.date && "border-destructive")}
            />
          </div>
          {errors.date && (
            <p className="text-sm text-destructive">{errors.date}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="time">
            Hora <span className="text-destructive">*</span>
          </Label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              id="time"
              type="time"
              value={formData.time}
              onChange={(e) =>
                setFormData({ ...formData, time: e.target.value })
              }
              className={cn("pl-10", errors.time && "border-destructive")}
            />
          </div>
          {errors.time && (
            <p className="text-sm text-destructive">{errors.time}</p>
          )}
        </div>
      </div>

      {/* Duración */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="duration">Duración</Label>
        <Select
          value={formData.duration.toString()}
          onValueChange={(value) =>
            setFormData({ ...formData, duration: Number(value) })
          }
        >
          <SelectTrigger id="duration">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DURATIONS.map((duration) => (
              <SelectItem key={duration.value} value={duration.value}>
                {duration.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Availability Status */}
      {formData.date && formData.time && (
        <Alert
          className={cn(
            availability.checking && "border-blue-500 bg-blue-50",
            availability.available && "border-green-500 bg-green-50",
            availability.available === false && "border-destructive bg-destructive/10"
          )}
        >
          <div className="flex items-center gap-2">
            {availability.checking ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : availability.available ? (
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            ) : availability.available === false ? (
              <AlertCircle className="h-4 w-4 text-destructive" />
            ) : null}
            <AlertDescription className="font-medium">
              {availability.message}
            </AlertDescription>
          </div>
        </Alert>
      )}

      {/* Servicio y Profesional */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="serviceType">Tipo de Servicio</Label>
          <Select
            value={formData.serviceType}
            onValueChange={(value) =>
              setFormData({ ...formData, serviceType: value })
            }
          >
            <SelectTrigger id="serviceType">
              <SelectValue placeholder="Seleccionar..." />
            </SelectTrigger>
            <SelectContent>
              {SERVICES.map((service) => (
                <SelectItem key={service} value={service}>
                  {service}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="professional">Profesional Asignado</Label>
          <Select
            value={formData.assignedProfessional}
            onValueChange={(value) =>
              setFormData({ ...formData, assignedProfessional: value })
            }
          >
            <SelectTrigger id="professional">
              <SelectValue placeholder="Seleccionar..." />
            </SelectTrigger>
            <SelectContent>
              {PROFESSIONALS.map((professional) => (
                <SelectItem key={professional} value={professional}>
                  {professional}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Estado */}
      <div className="flex flex-col gap-2">
        <Label>Estado de la Cita</Label>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((status) => (
            <Badge
              key={status.value}
              variant={
                formData.status === status.value ? "default" : "outline"
              }
              className="cursor-pointer px-4 py-2"
              onClick={() =>
                setFormData({ ...formData, status: status.value })
              }
            >
              {status.label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Notas */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="notes">Notas / Comentarios</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          rows={4}
          maxLength={300}
          placeholder="Observaciones adicionales (opcional, máx. 300 caracteres)"
          className="resize-none"
        />
        <p className="text-sm text-muted-foreground text-right">
          {formData.notes.length}/300 caracteres
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 justify-end pt-4 border-t">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          disabled={isLoading || availability.available === false}
        >
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isLoading ? "Creando..." : "Crear Cita"}
        </Button>
      </div>
    </form>
  )
}
