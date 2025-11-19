import { RootState } from "../../../lib/store/store"

export const selectIntegrationsState = (state: RootState) => state.integrations

export const selectWhatsAppConnection = (state: RootState) =>
  state.integrations.whatsappConnection

export const selectBotConfiguration = (state: RootState) =>
  state.integrations.botConfiguration

export const selectWebhookLogs = (state: RootState) =>
  state.integrations.webhookLogs

export const selectIsLoading = (state: RootState) => state.integrations.isLoading

export const selectError = (state: RootState) => state.integrations.error

export const selectIsConnected = (state: RootState) =>
  state.integrations.whatsappConnection?.isConnected || false

