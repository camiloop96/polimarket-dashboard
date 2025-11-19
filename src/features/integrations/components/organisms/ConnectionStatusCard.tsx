import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import { ConnectionStatus } from "../atoms/ConnectionStatus"
import { WhatsAppConnection } from "../../types"

interface ConnectionStatusCardProps {
  connection: WhatsAppConnection
  isTesting: boolean
  onTestConnection: () => void
  formatTime: (date: Date) => string
}

export function ConnectionStatusCard({
  connection,
  isTesting,
  onTestConnection,
  formatTime,
}: ConnectionStatusCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Estado de la Conexión</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <ConnectionStatus
            isConnected={connection.isConnected}
            phoneNumber={connection.phoneNumber}
          />

          {connection.phoneNumberId && (
            <div className="text-sm">
              <span className="text-muted-foreground">Phone Number ID: </span>
              <span className="font-mono">{connection.phoneNumberId}</span>
            </div>
          )}

          {connection.lastSync && (
            <div className="text-sm text-muted-foreground">
              Última sincronización: {formatTime(connection.lastSync)}
            </div>
          )}

          <Button
            onClick={onTestConnection}
            disabled={isTesting}
            variant="outline"
          >
            {isTesting ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Probando...
              </>
            ) : (
              "Probar conexión"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

