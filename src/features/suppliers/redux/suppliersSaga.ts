import { call, put, takeLatest } from "redux-saga/effects"
import { PayloadAction } from "@reduxjs/toolkit"
import {
  suppliersApi,
  Supplier,
  SupplierOrder,
  CreateSupplierDto,
  UpdateSupplierDto,
  CreateSupplierOrderDto,
} from "../api/suppliers.api"
import {
  setSuppliers,
  addSupplier,
  updateSupplier,
  removeSupplier,
  setSupplierOrders,
  addSupplierOrder,
  updateSupplierOrder,
  setLoading,
  setError,
} from "./suppliersSlice"

// Action types
const FETCH_SUPPLIERS = "suppliers/fetch"
const FETCH_SUPPLIER_ORDERS = "suppliers/fetchOrders"
const CREATE_SUPPLIER = "suppliers/create"
const UPDATE_SUPPLIER = "suppliers/update"
const DELETE_SUPPLIER = "suppliers/delete"
const CREATE_ORDER = "suppliers/createOrder"
const RECEIVE_ORDER = "suppliers/receiveOrder"

// Action creators
export const fetchSuppliers = () => ({
  type: FETCH_SUPPLIERS,
})

export const fetchSupplierOrders = (supplierId: string) => ({
  type: FETCH_SUPPLIER_ORDERS,
  payload: supplierId,
})

export const createSupplier = (data: CreateSupplierDto) => ({
  type: CREATE_SUPPLIER,
  payload: data,
})

export const updateSupplierAction = (id: string, data: UpdateSupplierDto) => ({
  type: UPDATE_SUPPLIER,
  payload: { id, data },
})

export const deleteSupplier = (id: string) => ({
  type: DELETE_SUPPLIER,
  payload: id,
})

export const createOrder = (
  supplierId: string,
  data: CreateSupplierOrderDto
) => ({
  type: CREATE_ORDER,
  payload: { supplierId, data },
})

export const receiveOrder = (orderId: string) => ({
  type: RECEIVE_ORDER,
  payload: orderId,
})

// Sagas
function* fetchSuppliersSaga() {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const suppliers: Supplier[] = yield call(suppliersApi.getAll)
    yield put(setSuppliers(suppliers))
  } catch (error: any) {
    console.error("Error fetching suppliers:", error)
    yield put(setError(error.message || "Error al cargar los proveedores"))
  } finally {
    yield put(setLoading(false))
  }
}

function* fetchSupplierOrdersSaga(action: PayloadAction<string>) {
  try {
    yield put(setError(null))
    const orders: SupplierOrder[] = yield call(
      suppliersApi.getOrderHistory,
      action.payload
    )
    yield put(setSupplierOrders(orders))
  } catch (error: any) {
    console.error("Error fetching supplier orders:", error)
    yield put(setError(error.message || "Error al cargar los pedidos"))
  }
}

function* createSupplierSaga(action: PayloadAction<CreateSupplierDto>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const supplier: Supplier = yield call(suppliersApi.create, action.payload)
    yield put(addSupplier(supplier))
  } catch (error: any) {
    console.error("Error creating supplier:", error)
    yield put(setError(error.message || "Error al crear el proveedor"))
  } finally {
    yield put(setLoading(false))
  }
}

function* updateSupplierSaga(
  action: PayloadAction<{ id: string; data: UpdateSupplierDto }>
) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const supplier: Supplier = yield call(
      suppliersApi.update,
      action.payload.id,
      action.payload.data
    )
    yield put(updateSupplier(supplier))
  } catch (error: any) {
    console.error("Error updating supplier:", error)
    yield put(setError(error.message || "Error al actualizar el proveedor"))
  } finally {
    yield put(setLoading(false))
  }
}

function* deleteSupplierSaga(action: PayloadAction<string>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    yield call(suppliersApi.delete, action.payload)
    yield put(removeSupplier(action.payload))
  } catch (error: any) {
    console.error("Error deleting supplier:", error)
    yield put(setError(error.message || "Error al eliminar el proveedor"))
  } finally {
    yield put(setLoading(false))
  }
}

function* createOrderSaga(
  action: PayloadAction<{ supplierId: string; data: CreateSupplierOrderDto }>
) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const order: SupplierOrder = yield call(
      suppliersApi.createOrder,
      action.payload.supplierId,
      action.payload.data
    )
    yield put(addSupplierOrder(order))
  } catch (error: any) {
    console.error("Error creating order:", error)
    yield put(setError(error.message || "Error al crear el pedido"))
  } finally {
    yield put(setLoading(false))
  }
}

function* receiveOrderSaga(action: PayloadAction<string>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const order: SupplierOrder = yield call(
      suppliersApi.receiveOrder,
      action.payload
    )
    yield put(updateSupplierOrder(order))
  } catch (error: any) {
    console.error("Error receiving order:", error)
    yield put(setError(error.message || "Error al recibir el pedido"))
  } finally {
    yield put(setLoading(false))
  }
}

// Watcher saga
export default function* suppliersSaga() {
  yield takeLatest(FETCH_SUPPLIERS, fetchSuppliersSaga)
  yield takeLatest(FETCH_SUPPLIER_ORDERS, fetchSupplierOrdersSaga)
  yield takeLatest(CREATE_SUPPLIER, createSupplierSaga)
  yield takeLatest(UPDATE_SUPPLIER, updateSupplierSaga)
  yield takeLatest(DELETE_SUPPLIER, deleteSupplierSaga)
  yield takeLatest(CREATE_ORDER, createOrderSaga)
  yield takeLatest(RECEIVE_ORDER, receiveOrderSaga)
}

