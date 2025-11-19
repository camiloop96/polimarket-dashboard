import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { WebhookLogItem } from "../atoms/WebhookLogItem"
import { WebhookLog } from "../../types"

interface WebhookLogsCardProps {
  logs: WebhookLog[]
  formatTime: (date: Date) => string
}

export function WebhookLogsCard({
  logs,
  formatTime,
}: WebhookLogsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Historial de Webhook</CardTitle>
        <CardDescription>
          Últimos eventos recibidos del webhook
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          {logs.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No hay eventos registrados
            </p>
          ) : (
            logs.map((log) => (
              <WebhookLogItem key={log.id} log={log} formatTime={formatTime} />
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}

