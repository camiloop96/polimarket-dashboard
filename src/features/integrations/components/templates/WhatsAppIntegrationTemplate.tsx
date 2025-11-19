import { ConnectionStatusCard } from "../organisms/ConnectionStatusCard"
import { WhatsAppConfigForm } from "../organisms/WhatsAppConfigForm"
import { BotConfigForm } from "../organisms/BotConfigForm"
import { WebhookLogsCard } from "../organisms/WebhookLogsCard"
import { WhatsAppConnection, BotConfiguration, WebhookLog } from "../../types"

interface WhatsAppIntegrationTemplateProps {
  connection: WhatsAppConnection
  botConfig: BotConfiguration
  logs: WebhookLog[]
  isTesting: boolean
  isSaving: boolean
  onConnectionChange: (connection: WhatsAppConnection) => void
  onBotConfigChange: (config: BotConfiguration) => void
  onTestConnection: () => void
  onSaveConfig: () => void
  onSaveBotConfig: () => void
  onDeleteConnection: () => void
  formatTime: (date: Date) => string
}

export function WhatsAppIntegrationTemplate({
  connection,
  botConfig,
  logs,
  isTesting,
  isSaving,
  onConnectionChange,
  onBotConfigChange,
  onTestConnection,
  onSaveConfig,
  onSaveBotConfig,
  onDeleteConnection,
  formatTime,
}: WhatsAppIntegrationTemplateProps) {
  return (
    <div className="flex flex-col gap-6 p-6 max-w-6xl mx-auto">
      <ConnectionStatusCard
        connection={connection}
        isTesting={isTesting}
        onTestConnection={onTestConnection}
        formatTime={formatTime}
      />

      <WhatsAppConfigForm
        connection={connection}
        isSaving={isSaving}
        onConnectionChange={onConnectionChange}
        onSave={onSaveConfig}
        onDelete={onDeleteConnection}
      />

      <BotConfigForm
        botConfig={botConfig}
        isSaving={isSaving}
        onBotConfigChange={onBotConfigChange}
        onSave={onSaveBotConfig}
      />

      <WebhookLogsCard logs={logs} formatTime={formatTime} />
    </div>
  )
}

