import { Calendar, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface EmptyStateProps {
  onCreateClick: () => void
}

export function EmptyState({ onCreateClick }: EmptyStateProps) {
  return (
    <Card className="flex items-center justify-center h-full min-h-[400px]">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          <Calendar className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-2">
          Aún no tienes citas para esta fecha
        </h3>
        <p className="text-muted-foreground mb-6">
          Crea tu primera cita para empezar a gestionar tu agenda.
        </p>
        <Button onClick={onCreateClick} size="lg">
          <Plus className="h-4 w-4 mr-2" />
          Crear cita
        </Button>
      </div>
    </Card>
  )
}

