import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"

interface AppointmentFiltersProps {
  onProfessionalChange?: (professional: string) => void
  onStatusChange?: (status: string) => void
}

const PROFESSIONALS = [
  "Todos",
  "Dr. Juan Pérez",
  "Dra. María García",
  "Dr. Carlos Rodríguez",
]

const STATUS_OPTIONS = [
  { value: "all", label: "Todos" },
  { value: "pending", label: "Pendiente" },
  { value: "confirmed", label: "Confirmada" },
  { value: "completed", label: "Completada" },
  { value: "cancelled", label: "Cancelada" },
]

export function AppointmentFilters({
  onProfessionalChange,
  onStatusChange,
}: AppointmentFiltersProps) {
  return (
    <div className="flex items-center gap-4 flex-wrap">
      <div className="flex items-center gap-2">
        <Label htmlFor="professional-filter" className="text-sm whitespace-nowrap">
          Profesional:
        </Label>
        <Select onValueChange={onProfessionalChange} defaultValue="all">
          <SelectTrigger id="professional-filter" className="w-[180px]">
            <SelectValue placeholder="Seleccionar" />
          </SelectTrigger>
          <SelectContent>
            {PROFESSIONALS.map((prof) => (
              <SelectItem key={prof} value={prof === "Todos" ? "all" : prof}>
                {prof}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Label htmlFor="status-filter" className="text-sm whitespace-nowrap">
          Estado:
        </Label>
        <Select onValueChange={onStatusChange} defaultValue="all">
          <SelectTrigger id="status-filter" className="w-[150px]">
            <SelectValue placeholder="Seleccionar" />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((status) => (
              <SelectItem key={status.value} value={status.value}>
                {status.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

