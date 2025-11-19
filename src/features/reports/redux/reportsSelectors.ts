import { RootState } from "@/lib/store/store"

export const selectSalesByCategory = (state: RootState) =>
  state.reports.salesByCategory
export const selectMonthlyTrend = (state: RootState) => state.reports.monthlyTrend
export const selectTopSellers = (state: RootState) => state.reports.topSellers
export const selectIsLoading = (state: RootState) => state.reports.isLoading
export const selectError = (state: RootState) => state.reports.error

