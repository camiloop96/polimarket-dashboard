import { RootState } from "@/lib/store/store"

export const selectProducts = (state: RootState) => state.products.products
export const selectCategories = (state: RootState) => state.products.categories
export const selectIsLoading = (state: RootState) => state.products.isLoading
export const selectError = (state: RootState) => state.products.error

