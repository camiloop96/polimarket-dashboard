import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { Delivery } from "../api/deliveries.api"

interface DeliveriesState {
  deliveries: Delivery[]
  isLoading: boolean
  error: string | null
}

const initialState: DeliveriesState = {
  deliveries: [],
  isLoading: false,
  error: null,
}

const deliveriesSlice = createSlice({
  name: "deliveries",
  initialState,
  reducers: {
    setDeliveries: (state, action: PayloadAction<Delivery[]>) => {
      state.deliveries = action.payload
    },
    addDelivery: (state, action: PayloadAction<Delivery>) => {
      state.deliveries.unshift(action.payload)
    },
    updateDelivery: (state, action: PayloadAction<Delivery>) => {
      const index = state.deliveries.findIndex(
        (delivery) => delivery.id === action.payload.id
      )
      if (index !== -1) {
        state.deliveries[index] = action.payload
      }
    },
    removeDelivery: (state, action: PayloadAction<string>) => {
      state.deliveries = state.deliveries.filter(
        (delivery) => delivery.id !== action.payload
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
  setDeliveries,
  addDelivery,
  updateDelivery,
  removeDelivery,
  setLoading,
  setError,
} = deliveriesSlice.actions

export default deliveriesSlice.reducer

