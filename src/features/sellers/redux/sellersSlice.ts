import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { Seller, PerformanceData } from "../api/sellers.api"

interface SellersState {
  sellers: Seller[]
  selectedSellerPerformance: PerformanceData[]
  isLoading: boolean
  error: string | null
}

const initialState: SellersState = {
  sellers: [],
  selectedSellerPerformance: [],
  isLoading: false,
  error: null,
}

const sellersSlice = createSlice({
  name: "sellers",
  initialState,
  reducers: {
    setSellers: (state, action: PayloadAction<Seller[]>) => {
      state.sellers = action.payload
    },
    addSeller: (state, action: PayloadAction<Seller>) => {
      state.sellers.unshift(action.payload)
    },
    updateSeller: (state, action: PayloadAction<Seller>) => {
      const index = state.sellers.findIndex(
        (seller) => seller.id === action.payload.id
      )
      if (index !== -1) {
        state.sellers[index] = action.payload
      }
    },
    removeSeller: (state, action: PayloadAction<string>) => {
      state.sellers = state.sellers.filter(
        (seller) => seller.id !== action.payload
      )
    },
    setSellerPerformance: (state, action: PayloadAction<PerformanceData[]>) => {
      state.selectedSellerPerformance = action.payload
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
  setSellers,
  addSeller,
  updateSeller,
  removeSeller,
  setSellerPerformance,
  setLoading,
  setError,
} = sellersSlice.actions

export default sellersSlice.reducer

