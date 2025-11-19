import { RootState } from "@/lib/store/store"

export const selectSuppliers = (state: RootState) => state.suppliers.suppliers
export const selectSupplierOrders = (state: RootState) =>
  state.suppliers.selectedSupplierOrders
export const selectIsLoading = (state: RootState) => state.suppliers.isLoading
export const selectError = (state: RootState) => state.suppliers.error

