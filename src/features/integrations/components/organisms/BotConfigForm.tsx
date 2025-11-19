import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RefreshCw } from "lucide-react"
import { FormField } from "../molecules/FormField"
import { BotConfiguration } from "../../types"

interface BotConfigFormProps {
  botConfig: BotConfiguration
  isSaving: boolean
  onBotConfigChange: (config: BotConfiguration) => void
  onSave: () => void
}

export function BotConfigForm({
  botConfig,
  isSaving,
  onBotConfigChange,
  onSave,
}: BotConfigFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Configuración del Bot Automático</CardTitle>
        <CardDescription>
          Configura cómo y cuándo el bot responderá automáticamente
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <Label htmlFor="bot-active">Bot activo</Label>
              <p className="text-sm text-muted-foreground">
                Activa o desactiva el bot automático
              </p>
            </div>
            <Switch
              id="bot-active"
              checked={botConfig.isActive}
              onCheckedChange={(checked) =>
                onBotConfigChange({ ...botConfig, isActive: checked })
              }
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="bot-mode">Modalidad de respuesta</Label>
            <Select
              value={botConfig.mode}
              onValueChange={(value: BotConfiguration["mode"]) =>
                onBotConfigChange({ ...botConfig, mode: value })
              }
            >
              <SelectTrigger id="bot-mode">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="always">Responde siempre</SelectItem>
                <SelectItem value="off_hours">Solo fuera de horario</SelectItem>
                <SelectItem value="no_agent">Solo si no hay agente</SelectItem>
                <SelectItem value="manual">
                  Manual (solo cuando activas el botón)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <FormField
            id="welcomeMessage"
            label="Mensaje de bienvenida"
            type="textarea"
            placeholder="¡Hola! Bienvenido a nuestro servicio..."
            value={botConfig.welcomeMessage || ""}
            onChange={(value) =>
              onBotConfigChange({ ...botConfig, welcomeMessage: value })
            }
            rows={3}
          />

          <FormField
            id="offHoursMessage"
            label="Mensaje fuera de horario"
            type="textarea"
            placeholder="Lo sentimos, estamos fuera de horario..."
            value={botConfig.offHoursMessage || ""}
            onChange={(value) =>
              onBotConfigChange({ ...botConfig, offHoursMessage: value })
            }
            rows={3}
          />

          <FormField
            id="defaultMessage"
            label="Mensaje predeterminado si no entiende"
            type="textarea"
            placeholder="No entendí tu mensaje. ¿Puedes reformularlo?"
            value={botConfig.defaultMessage || ""}
            onChange={(value) =>
              onBotConfigChange({ ...botConfig, defaultMessage: value })
            }
            rows={3}
          />

          <Button onClick={onSave} disabled={isSaving}>
            {isSaving ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Guardando...
              </>
            ) : (
              "Guardar configuración del bot"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

