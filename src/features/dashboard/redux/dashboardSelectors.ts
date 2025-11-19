import { RootState } from "@/lib/store/store"

export const selectMetrics = (state: RootState) => state.dashboard?.metrics
export const selectWeeklySales = (state: RootState) => state.dashboard?.weeklySales || []
export const selectRecentSales = (state: RootState) => state.dashboard?.recentSales || []
export const selectAlerts = (state: RootState) => state.dashboard?.alerts || []
export const selectIsLoading = (state: RootState) => state.dashboard?.isLoading || false
export const selectError = (state: RootState) => state.dashboard?.error

