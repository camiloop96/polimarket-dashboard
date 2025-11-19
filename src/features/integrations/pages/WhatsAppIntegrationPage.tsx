import { useEffect, useState } from "react"
import { Helmet } from "@/components/Helmet"
import { WhatsAppIntegrationTemplate } from "../components/templates/WhatsAppIntegrationTemplate"
import { WhatsAppConnection, BotConfiguration, WebhookLog } from "../types"
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import {
  selectWhatsAppConnection,
  selectBotConfiguration,
  selectWebhookLogs,
  selectIsLoading,
  selectError,
} from "../redux/integrationsSelectors"
import {
  fetchWhatsAppConnection,
  saveWhatsAppConnection,
  testWhatsAppConnection,
  deleteWhatsAppConnection,
  fetchBotConfiguration,
  saveBotConfiguration,
} from "../redux/integrationsSaga"

export function WhatsAppIntegrationPage() {
  const dispatch = useAppDispatch()
  const connection = useAppSelector(selectWhatsAppConnection)
  const botConfig = useAppSelector(selectBotConfiguration)
  const logs = useAppSelector(selectWebhookLogs)
  const isLoading = useAppSelector(selectIsLoading)
  const error = useAppSelector(selectError)

  const [localConnection, setLocalConnection] = useState<WhatsAppConnection>({
    isConnected: false,
    webhookUrl: "https://api.tudominio.com/webhook/whatsapp",
  })

  const [localBotConfig, setLocalBotConfig] = useState<BotConfiguration>({
    isActive: false,
    mode: "always",
  })

  useEffect(() => {
    dispatch(fetchWhatsAppConnection())
    dispatch(fetchBotConfiguration())
  }, [dispatch])

  useEffect(() => {
    if (connection) {
      setLocalConnection(connection)
    }
  }, [connection])

  useEffect(() => {
    if (botConfig) {
      setLocalBotConfig(botConfig)
    }
  }, [botConfig])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleTestConnection = () => {
    if (localConnection.id) {
      dispatch(testWhatsAppConnection(localConnection.id))
    }
  }

  const handleSaveConfig = () => {
    dispatch(saveWhatsAppConnection(localConnection))
  }

  const handleSaveBotConfig = () => {
    dispatch(saveBotConfiguration(localBotConfig))
  }

  const handleDeleteConnection = () => {
    if (confirm("¿Estás seguro de eliminar esta conexión?") && localConnection.id) {
      dispatch(deleteWhatsAppConnection(localConnection.id))
    }
  }

  return (
    <>
      <Helmet
        title="Integración WhatsApp | Dashboard"
        description="Configura tu integración con WhatsApp Cloud API"
      />
      <WhatsAppIntegrationTemplate
        connection={localConnection}
        botConfig={localBotConfig}
        logs={logs}
        isTesting={isLoading}
        isSaving={isLoading}
        onConnectionChange={setLocalConnection}
        onBotConfigChange={setLocalBotConfig}
        onTestConnection={handleTestConnection}
        onSaveConfig={handleSaveConfig}
        onSaveBotConfig={handleSaveBotConfig}
        onDeleteConnection={handleDeleteConnection}
        formatTime={formatTime}
      />
      {error && (
        <div className="fixed bottom-4 right-4 bg-red-500 text-white px-4 py-2 rounded">
          {error}
        </div>
      )}
    </>
  )
}
