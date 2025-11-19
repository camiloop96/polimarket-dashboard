import { CheckCircle2, XCircle } from "lucide-react"
import { WebhookLog } from "../../types"

interface WebhookLogItemProps {
  log: WebhookLog
  formatTime: (date: Date) => string
}

export function WebhookLogItem({ log, formatTime }: WebhookLogItemProps) {
  return (
    <div className="flex items-center gap-3 p-2 rounded border border-border">
      {log.status === "success" ? (
        <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
      ) : (
        <XCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
      )}
      <span className="text-sm font-mono text-muted-foreground">
        {formatTime(log.timestamp)}
      </span>
      <span className="text-sm">—</span>
      <span className="text-sm">{log.message}</span>
    </div>
  )
}

