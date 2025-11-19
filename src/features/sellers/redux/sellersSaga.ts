import { call, put, takeLatest } from "redux-saga/effects"
import { PayloadAction } from "@reduxjs/toolkit"
import {
  sellersApi,
  Seller,
  PerformanceData,
  CreateSellerDto,
  UpdateSellerDto,
} from "../api/sellers.api"
import {
  setSellers,
  addSeller,
  updateSeller,
  removeSeller,
  setSellerPerformance,
  setLoading,
  setError,
} from "./sellersSlice"

// Action types
const FETCH_SELLERS = "sellers/fetch"
const FETCH_SELLER_PERFORMANCE = "sellers/fetchPerformance"
const CREATE_SELLER = "sellers/create"
const UPDATE_SELLER = "sellers/update"
const DELETE_SELLER = "sellers/delete"

// Action creators
export const fetchSellers = () => ({
  type: FETCH_SELLERS,
})

export const fetchSellerPerformance = (
  id: string,
  month?: number,
  year?: number
) => ({
  type: FETCH_SELLER_PERFORMANCE,
  payload: { id, month, year },
})

export const createSeller = (data: CreateSellerDto) => ({
  type: CREATE_SELLER,
  payload: data,
})

export const updateSellerAction = (id: string, data: UpdateSellerDto) => ({
  type: UPDATE_SELLER,
  payload: { id, data },
})

export const deleteSeller = (id: string) => ({
  type: DELETE_SELLER,
  payload: id,
})

// Sagas
function* fetchSellersSaga() {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const sellers: Seller[] = yield call(sellersApi.getAll)
    yield put(setSellers(sellers))
  } catch (error: any) {
    console.error("Error fetching sellers:", error)
    yield put(setError(error.message || "Error al cargar los vendedores"))
  } finally {
    yield put(setLoading(false))
  }
}

function* fetchSellerPerformanceSaga(
  action: PayloadAction<{ id: string; month?: number; year?: number }>
) {
  try {
    yield put(setError(null))
    const performance: PerformanceData[] = yield call(
      sellersApi.getPerformance,
      action.payload.id,
      action.payload.month,
      action.payload.year
    )
    yield put(setSellerPerformance(performance))
  } catch (error: any) {
    console.error("Error fetching seller performance:", error)
    yield put(setError(error.message || "Error al cargar el rendimiento"))
  }
}

function* createSellerSaga(action: PayloadAction<CreateSellerDto>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const seller: Seller = yield call(sellersApi.create, action.payload)
    yield put(addSeller(seller))
  } catch (error: any) {
    console.error("Error creating seller:", error)
    yield put(setError(error.message || "Error al crear el vendedor"))
  } finally {
    yield put(setLoading(false))
  }
}

function* updateSellerSaga(
  action: PayloadAction<{ id: string; data: UpdateSellerDto }>
) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const seller: Seller = yield call(
      sellersApi.update,
      action.payload.id,
      action.payload.data
    )
    yield put(updateSeller(seller))
  } catch (error: any) {
    console.error("Error updating seller:", error)
    yield put(setError(error.message || "Error al actualizar el vendedor"))
  } finally {
    yield put(setLoading(false))
  }
}

function* deleteSellerSaga(action: PayloadAction<string>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    yield call(sellersApi.delete, action.payload)
    yield put(removeSeller(action.payload))
  } catch (error: any) {
    console.error("Error deleting seller:", error)
    yield put(setError(error.message || "Error al eliminar el vendedor"))
  } finally {
    yield put(setLoading(false))
  }
}

// Watcher saga
export default function* sellersSaga() {
  yield takeLatest(FETCH_SELLERS, fetchSellersSaga)
  yield takeLatest(FETCH_SELLER_PERFORMANCE, fetchSellerPerformanceSaga)
  yield takeLatest(CREATE_SELLER, createSellerSaga)
  yield takeLatest(UPDATE_SELLER, updateSellerSaga)
  yield takeLatest(DELETE_SELLER, deleteSellerSaga)
}

