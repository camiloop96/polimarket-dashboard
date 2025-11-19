import apiClient from "../../../lib/api/client"
import {
  WhatsAppConnection,
  BotConfiguration,
  WebhookLog,
} from "../types"

export interface IntegrationResponse {
  id: string
  type: string
  phoneNumber?: string
  phoneNumberId?: string
  isConnected: boolean
  lastSync?: string
  token?: string
  wabaId?: string
  verifyToken?: string
  webhookUrl?: string
  businessName?: string
  associatedNumber?: string
  n8nFlowUrl?: string
  botIsActive: boolean
  botMode: string
  welcomeMessage?: string
  offHoursMessage?: string
  defaultMessage?: string
  businessHours?: {
    days: number[]
    startTime: string
    endTime: string
  }
  assignToOperator: boolean
  createdAt: string
  updatedAt: string
}

const mapIntegrationToWhatsAppConnection = (
  integration: IntegrationResponse
): WhatsAppConnection => ({
  id: integration.id,
  phoneNumber: integration.phoneNumber,
  phoneNumberId: integration.phoneNumberId,
  isConnected: integration.isConnected,
  lastSync: integration.lastSync ? new Date(integration.lastSync) : undefined,
  token: integration.token,
  wabaId: integration.wabaId,
  verifyToken: integration.verifyToken,
  webhookUrl: integration.webhookUrl,
  businessName: integration.businessName,
  associatedNumber: integration.associatedNumber,
  n8nFlowUrl: integration.n8nFlowUrl,
})

const mapIntegrationToBotConfiguration = (
  integration: IntegrationResponse
): BotConfiguration => ({
  isActive: integration.botIsActive,
  mode: integration.botMode as "always" | "off_hours" | "no_agent" | "manual",
  welcomeMessage: integration.welcomeMessage,
  offHoursMessage: integration.offHoursMessage,
  defaultMessage: integration.defaultMessage,
  businessHours: integration.businessHours,
  assignToOperator: integration.assignToOperator,
})

export const integrationsApi = {
  // WhatsApp Connection
  getWhatsAppConnection: async (): Promise<WhatsAppConnection | null> => {
    try {
      const response = await apiClient.get<IntegrationResponse>(
        "/integrations/type/whatsapp"
      )
      if (response.data) {
        return mapIntegrationToWhatsAppConnection(response.data)
      }
      return null
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null
      }
      throw error
    }
  },

  saveWhatsAppConnection: async (
    connection: WhatsAppConnection
  ): Promise<WhatsAppConnection> => {
    const payload = {
      type: "whatsapp",
      phoneNumber: connection.phoneNumber,
      phoneNumberId: connection.phoneNumberId,
      isConnected: connection.isConnected,
      token: connection.token,
      wabaId: connection.wabaId,
      verifyToken: connection.verifyToken,
      webhookUrl: connection.webhookUrl,
      businessName: connection.businessName,
      associatedNumber: connection.associatedNumber,
      n8nFlowUrl: connection.n8nFlowUrl,
    }

    let response
    if (connection.id) {
      response = await apiClient.patch<IntegrationResponse>(
        `/integrations/${connection.id}`,
        payload
      )
    } else {
      response = await apiClient.post<IntegrationResponse>(
        "/integrations",
        payload
      )
    }

    return mapIntegrationToWhatsAppConnection(response.data)
  },

  testWhatsAppConnection: async (
    connectionId: string
  ): Promise<{ success: boolean; message?: string }> => {
    const response = await apiClient.post<{
      success: boolean
      message?: string
    }>(`/integrations/${connectionId}/test`)
    return response.data
  },

  deleteWhatsAppConnection: async (connectionId: string): Promise<void> => {
    await apiClient.delete(`/integrations/${connectionId}`)
  },

  // Bot Configuration
  getBotConfiguration: async (): Promise<BotConfiguration | null> => {
    try {
      const response = await apiClient.get<IntegrationResponse>(
        "/integrations/type/whatsapp"
      )
      if (response.data) {
        return mapIntegrationToBotConfiguration(response.data)
      }
      return null
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null
      }
      throw error
    }
  },

  saveBotConfiguration: async (
    config: BotConfiguration,
    integrationId?: string
  ): Promise<BotConfiguration> => {
    const payload = {
      botIsActive: config.isActive,
      botMode: config.mode,
      welcomeMessage: config.welcomeMessage,
      offHoursMessage: config.offHoursMessage,
      defaultMessage: config.defaultMessage,
      businessHours: config.businessHours,
      assignToOperator: config.assignToOperator,
    }

    let response
    if (integrationId) {
      response = await apiClient.patch<IntegrationResponse>(
        `/integrations/${integrationId}`,
        payload
      )
    } else {
      // Si no hay ID, buscar la integración de WhatsApp existente
      const existing = await integrationsApi.getWhatsAppConnection()
      if (existing?.id) {
        response = await apiClient.patch<IntegrationResponse>(
          `/integrations/${existing.id}`,
          { ...payload, type: "whatsapp" }
        )
      } else {
        response = await apiClient.post<IntegrationResponse>("/integrations", {
          ...payload,
          type: "whatsapp",
        })
      }
    }

    return mapIntegrationToBotConfiguration(response.data)
  },

  // Webhook Logs
  getWebhookLogs: async (): Promise<WebhookLog[]> => {
    // TODO: Implementar cuando se agregue el endpoint de webhook logs
    return []
  },
}

