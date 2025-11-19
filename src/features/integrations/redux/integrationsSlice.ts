import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import {
  WhatsAppConnection,
  BotConfiguration,
  WebhookLog,
} from "../types"

interface IntegrationsState {
  whatsappConnection: WhatsAppConnection | null
  botConfiguration: BotConfiguration | null
  webhookLogs: WebhookLog[]
  isLoading: boolean
  error: string | null
}

const initialState: IntegrationsState = {
  whatsappConnection: null,
  botConfiguration: null,
  webhookLogs: [],
  isLoading: false,
  error: null,
}

const integrationsSlice = createSlice({
  name: "integrations",
  initialState,
  reducers: {
    setWhatsAppConnection: (
      state,
      action: PayloadAction<WhatsAppConnection | null>
    ) => {
      state.whatsappConnection = action.payload
    },
    setBotConfiguration: (state, action: PayloadAction<BotConfiguration | null>) => {
      state.botConfiguration = action.payload
    },
    addWebhookLog: (state, action: PayloadAction<WebhookLog>) => {
      state.webhookLogs.unshift(action.payload)
      // Mantener solo los últimos 100 logs
      if (state.webhookLogs.length > 100) {
        state.webhookLogs = state.webhookLogs.slice(0, 100)
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    clearConnection: (state) => {
      state.whatsappConnection = null
    },
  },
})

export const {
  setWhatsAppConnection,
  setBotConfiguration,
  addWebhookLog,
  setLoading,
  setError,
  clearConnection,
} = integrationsSlice.actions

export default integrationsSlice.reducer

