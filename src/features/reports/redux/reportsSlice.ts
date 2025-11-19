import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import {
  SalesByCategory,
  MonthlyTrend,
  TopSeller,
} from "../api/reports.api"

interface ReportsState {
  salesByCategory: SalesByCategory[]
  monthlyTrend: MonthlyTrend[]
  topSellers: TopSeller[]
  isLoading: boolean
  error: string | null
}

const initialState: ReportsState = {
  salesByCategory: [],
  monthlyTrend: [],
  topSellers: [],
  isLoading: false,
  error: null,
}

const reportsSlice = createSlice({
  name: "reports",
  initialState,
  reducers: {
    setSalesByCategory: (state, action: PayloadAction<SalesByCategory[]>) => {
      state.salesByCategory = action.payload
    },
    setMonthlyTrend: (state, action: PayloadAction<MonthlyTrend[]>) => {
      state.monthlyTrend = action.payload
    },
    setTopSellers: (state, action: PayloadAction<TopSeller[]>) => {
      state.topSellers = action.payload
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
  setSalesByCategory,
  setMonthlyTrend,
  setTopSellers,
  setLoading,
  setError,
} = reportsSlice.actions

export default reportsSlice.reducer

