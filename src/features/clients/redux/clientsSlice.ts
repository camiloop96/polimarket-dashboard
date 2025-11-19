import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { Client } from "../api/clients.api"

interface ClientsState {
  clients: Client[]
  isLoading: boolean
  error: string | null
}

const initialState: ClientsState = {
  clients: [],
  isLoading: false,
  error: null,
}

const clientsSlice = createSlice({
  name: "clients",
  initialState,
  reducers: {
    setClients: (state, action: PayloadAction<Client[]>) => {
      state.clients = action.payload
    },
    addClient: (state, action: PayloadAction<Client>) => {
      state.clients.unshift(action.payload)
    },
    updateClient: (state, action: PayloadAction<Client>) => {
      const index = state.clients.findIndex(
        (client) => client.id === action.payload.id
      )
      if (index !== -1) {
        state.clients[index] = action.payload
      }
    },
    removeClient: (state, action: PayloadAction<string>) => {
      state.clients = state.clients.filter(
        (client) => client.id !== action.payload
      )
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const {
  setClients,
  addClient,
  updateClient,
  removeClient,
  setLoading,
  setError,
} = clientsSlice.actions

export default clientsSlice.reducer

