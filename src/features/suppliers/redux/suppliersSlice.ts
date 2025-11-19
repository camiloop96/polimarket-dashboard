import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { Supplier, SupplierOrder } from "../api/suppliers.api"

interface SuppliersState {
  suppliers: Supplier[]
  selectedSupplierOrders: SupplierOrder[]
  isLoading: boolean
  error: string | null
}

const initialState: SuppliersState = {
  suppliers: [],
  selectedSupplierOrders: [],
  isLoading: false,
  error: null,
}

const suppliersSlice = createSlice({
  name: "suppliers",
  initialState,
  reducers: {
    setSuppliers: (state, action: PayloadAction<Supplier[]>) => {
      state.suppliers = action.payload
    },
    addSupplier: (state, action: PayloadAction<Supplier>) => {
      state.suppliers.unshift(action.payload)
    },
    updateSupplier: (state, action: PayloadAction<Supplier>) => {
      const index = state.suppliers.findIndex(
        (supplier) => supplier.id === action.payload.id
      )
      if (index !== -1) {
        state.suppliers[index] = action.payload
      }
    },
    removeSupplier: (state, action: PayloadAction<string>) => {
      state.suppliers = state.suppliers.filter(
        (supplier) => supplier.id !== action.payload
      )
    },
    setSupplierOrders: (state, action: PayloadAction<SupplierOrder[]>) => {
      state.selectedSupplierOrders = action.payload
    },
    addSupplierOrder: (state, action: PayloadAction<SupplierOrder>) => {
      state.selectedSupplierOrders.unshift(action.payload)
    },
    updateSupplierOrder: (state, action: PayloadAction<SupplierOrder>) => {
      const index = state.selectedSupplierOrders.findIndex(
        (order) => order.id === action.payload.id
      )
      if (index !== -1) {
        state.selectedSupplierOrders[index] = action.payload
      }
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
  setSuppliers,
  addSupplier,
  updateSupplier,
  removeSupplier,
  setSupplierOrders,
  addSupplierOrder,
  updateSupplierOrder,
  setLoading,
  setError,
} = suppliersSlice.actions

export default suppliersSlice.reducer

