import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCw, Trash2 } from "lucide-react"
import { FormField } from "../molecules/FormField"
import { CopyableField } from "../molecules/CopyableField"
import { WhatsAppConnection } from "../../types"

interface WhatsAppConfigFormProps {
  connection: WhatsAppConnection
  isSaving: boolean
  onConnectionChange: (connection: WhatsAppConnection) => void
  onSave: () => void
  onDelete: () => void
}

export function WhatsAppConfigForm({
  connection,
  isSaving,
  onConnectionChange,
  onSave,
  onDelete,
}: WhatsAppConfigFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Configuración de la Cuenta</CardTitle>
        <CardDescription>
          Configura tu cuenta de WhatsApp Cloud API con los datos que Meta te
          proporciona
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <FormField
            id="token"
            label="WhatsApp Token"
            type="password"
            placeholder="EAAxxxxxxxxxxxxx"
            value={connection.token || ""}
            onChange={(value) =>
              onConnectionChange({ ...connection, token: value })
            }
            required
          />

          <FormField
            id="phoneNumberId"
            label="Phone Number ID"
            placeholder="1234567890"
            value={connection.phoneNumberId || ""}
            onChange={(value) =>
              onConnectionChange({ ...connection, phoneNumberId: value })
            }
            required
          />

          <FormField
            id="wabaId"
            label="WhatsApp Business Account ID (WABA ID)"
            placeholder="123456789012345"
            value={connection.wabaId || ""}
            onChange={(value) =>
              onConnectionChange({ ...connection, wabaId: value })
            }
            required
          />

          <FormField
            id="verifyToken"
            label="Verify Token"
            placeholder="mi_token_secreto"
            value={connection.verifyToken || ""}
            onChange={(value) =>
              onConnectionChange({ ...connection, verifyToken: value })
            }
            required
          />

          {connection.webhookUrl && (
            <CopyableField
              id="webhookUrl"
              label="URL del Webhook"
              value={connection.webhookUrl}
              description="Esta URL se genera automáticamente. Úsala para configurar el webhook en Meta."
            />
          )}

          <FormField
            id="businessName"
            label="Nombre del Negocio"
            placeholder="Mi Empresa"
            value={connection.businessName || ""}
            onChange={(value) =>
              onConnectionChange({ ...connection, businessName: value })
            }
          />

          <FormField
            id="associatedNumber"
            label="Número Asociado"
            placeholder="+57 300 123 4567"
            value={connection.associatedNumber || ""}
            onChange={(value) =>
              onConnectionChange({ ...connection, associatedNumber: value })
            }
          />

          <div className="flex gap-2 pt-2">
            <Button onClick={onSave} disabled={isSaving}>
              {isSaving ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Guardando...
                </>
              ) : (
                "Guardar configuración"
              )}
            </Button>
            <Button
              variant="destructive"
              onClick={onDelete}
              disabled={!connection.isConnected}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Eliminar conexión
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

