import { RootState } from "@/lib/store/store"

export const selectDeliveries = (state: RootState) => state.deliveries.deliveries
export const selectIsLoading = (state: RootState) => state.deliveries.isLoading
export const selectError = (state: RootState) => state.deliveries.error

