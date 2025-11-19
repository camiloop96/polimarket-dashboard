import { useState, useEffect, useRef } from "react"
import { Search, Plus, X, User } from "lucide-react"
import { Patient } from "@/features/patients/types"
import { patientsApi } from "@/features/patients/api/patients.api"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PatientAutocompleteProps {
  value: string
  onSelect: (patient: Patient) => void
  onClear: () => void
  error?: string
}

export function PatientAutocomplete({
  value,
  onSelect,
  onClear,
  error,
}: PatientAutocompleteProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Patient[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    const searchPatients = async () => {
      if (query.length < 2) {
        setResults([])
        return
      }

      setIsLoading(true)
      try {
        const patients = await patientsApi.search(query)
        setResults(patients)
        setIsOpen(true)
      } catch (error) {
        console.error("Error searching patients:", error)
        setResults([])
      } finally {
        setIsLoading(false)
      }
    }

    const debounce = setTimeout(searchPatients, 300)
    return () => clearTimeout(debounce)
  }, [query])

  const handleSelect = (patient: Patient) => {
    setSelectedPatient(patient)
    setQuery("")
    setIsOpen(false)
    onSelect(patient)
  }

  const handleClear = () => {
    setSelectedPatient(null)
    setQuery("")
    setResults([])
    onClear()
  }

  return (
    <div ref={wrapperRef} className="relative flex flex-col gap-2">
      <Label>
        Paciente <span className="text-red-500">*</span>
      </Label>

      {selectedPatient ? (
        <Card className="p-3 flex items-center gap-3 bg-primary/5 border-primary/20">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">
              {selectedPatient.firstName} {selectedPatient.lastName}
            </p>
            <p className="text-sm text-muted-foreground truncate">
              {selectedPatient.phone}
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleClear}
            className="h-8 w-8 shrink-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </Card>
      ) : (
        <>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => query.length >= 2 && setIsOpen(true)}
              placeholder="Buscar paciente por nombre o teléfono..."
              className={cn("pl-10", error && "border-destructive")}
            />
          </div>

          {isOpen && (
            <Card className="absolute z-50 w-full mt-[76px] max-h-60 overflow-auto">
              {isLoading ? (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  Buscando...
                </div>
              ) : results.length > 0 ? (
                <div className="p-1">
                  {results.map((patient) => (
                    <Button
                      key={patient.id}
                      type="button"
                      variant="ghost"
                      onClick={() => handleSelect(patient)}
                      className="w-full justify-start h-auto p-3 flex flex-col items-start gap-1"
                    >
                      <span className="font-medium">
                        {patient.firstName} {patient.lastName}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {patient.phone}
                        {patient.email && ` • ${patient.email}`}
                      </span>
                    </Button>
                  ))}
                </div>
              ) : query.length >= 2 ? (
                <div className="p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-2">
                    No se encontraron pacientes
                  </p>
                  <Button type="button" variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Crear nuevo paciente
                  </Button>
                </div>
              ) : null}
            </Card>
          )}
        </>
      )}

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}
