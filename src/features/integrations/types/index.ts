export interface WhatsAppConnection {
  id?: string
  phoneNumber?: string
  phoneNumberId?: string
  isConnected: boolean
  lastSync?: Date
  token?: string
  wabaId?: string
  verifyToken?: string
  webhookUrl?: string
  businessName?: string
  associatedNumber?: string
  n8nFlowUrl?: string
}

export interface BotConfiguration {
  isActive: boolean
  mode: "always" | "off_hours" | "no_agent" | "manual"
  welcomeMessage?: string
  offHoursMessage?: string
  defaultMessage?: string
  businessHours?: {
    days: number[]
    startTime: string
    endTime: string
  }
  assignToOperator?: boolean
}

export interface WebhookLog {
  id: string
  timestamp: Date
  type: "incoming" | "outgoing" | "error" | "bot_response" | "human_handoff"
  message: string
  status: "success" | "error"
}

