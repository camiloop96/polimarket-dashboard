import { RootState } from "@/lib/store/store"

export const selectSellers = (state: RootState) => state.sellers.sellers
export const selectSellerPerformance = (state: RootState) =>
  state.sellers.selectedSellerPerformance
export const selectIsLoading = (state: RootState) => state.sellers.isLoading
export const selectError = (state: RootState) => state.sellers.error

