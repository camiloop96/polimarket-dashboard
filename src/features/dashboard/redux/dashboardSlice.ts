import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import {
  DashboardMetrics,
  WeeklySale,
  RecentSale,
  Alert,
} from "../api/dashboard.api"

interface DashboardState {
  metrics: DashboardMetrics | null
  weeklySales: WeeklySale[]
  recentSales: RecentSale[]
  alerts: Alert[]
  isLoading: boolean
  error: string | null
}

const initialState: DashboardState = {
  metrics: null,
  weeklySales: [],
  recentSales: [],
  alerts: [],
  isLoading: false,
  error: null,
}

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setMetrics: (state, action: PayloadAction<DashboardMetrics>) => {
      state.metrics = action.payload
    },
    setWeeklySales: (state, action: PayloadAction<WeeklySale[]>) => {
      state.weeklySales = action.payload
    },
    setRecentSales: (state, action: PayloadAction<RecentSale[]>) => {
      state.recentSales = action.payload
    },
    setAlerts: (state, action: PayloadAction<Alert[]>) => {
      state.alerts = action.payload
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
  setMetrics,
  setWeeklySales,
  setRecentSales,
  setAlerts,
  setLoading,
  setError,
} = dashboardSlice.actions

export default dashboardSlice.reducer

