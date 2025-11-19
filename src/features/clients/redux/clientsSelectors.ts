import { RootState } from "@/lib/store/store"

export const selectClients = (state: RootState) => state.clients.clients
export const selectIsLoading = (state: RootState) => state.clients.isLoading
export const selectError = (state: RootState) => state.clients.error

