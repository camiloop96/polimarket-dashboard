import { call, put, takeLatest } from "redux-saga/effects"
import { PayloadAction } from "@reduxjs/toolkit"
import {
  deliveriesApi,
  Delivery,
  CreateDeliveryDto,
  UpdateDeliveryDto,
  FilterDeliveryDto,
} from "../api/deliveries.api"
import {
  setDeliveries,
  addDelivery,
  updateDelivery,
  removeDelivery,
  setLoading,
  setError,
} from "./deliveriesSlice"

// Action types
const FETCH_DELIVERIES = "deliveries/fetch"
const CREATE_DELIVERY = "deliveries/create"
const UPDATE_DELIVERY = "deliveries/update"
const DELETE_DELIVERY = "deliveries/delete"
const MARK_AS_DELIVERED = "deliveries/markAsDelivered"

// Action creators
export const fetchDeliveries = (filters?: FilterDeliveryDto) => ({
  type: FETCH_DELIVERIES,
  payload: filters,
})

export const createDelivery = (data: CreateDeliveryDto) => ({
  type: CREATE_DELIVERY,
  payload: data,
})

export const updateDeliveryAction = (id: string, data: UpdateDeliveryDto) => ({
  type: UPDATE_DELIVERY,
  payload: { id, data },
})

export const deleteDelivery = (id: string) => ({
  type: DELETE_DELIVERY,
  payload: id,
})

export const markAsDelivered = (id: string) => ({
  type: MARK_AS_DELIVERED,
  payload: id,
})

// Sagas
function* fetchDeliveriesSaga(action: PayloadAction<FilterDeliveryDto | undefined>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const deliveries: Delivery[] = yield call(
      deliveriesApi.getAll,
      action.payload
    )
    yield put(setDeliveries(deliveries))
  } catch (error: any) {
    console.error("Error fetching deliveries:", error)
    yield put(setError(error.message || "Error al cargar las entregas"))
  } finally {
    yield put(setLoading(false))
  }
}

function* createDeliverySaga(action: PayloadAction<CreateDeliveryDto>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const delivery: Delivery = yield call(deliveriesApi.create, action.payload)
    yield put(addDelivery(delivery))
  } catch (error: any) {
    console.error("Error creating delivery:", error)
    yield put(setError(error.message || "Error al crear la entrega"))
  } finally {
    yield put(setLoading(false))
  }
}

function* updateDeliverySaga(
  action: PayloadAction<{ id: string; data: UpdateDeliveryDto }>
) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const delivery: Delivery = yield call(
      deliveriesApi.update,
      action.payload.id,
      action.payload.data
    )
    yield put(updateDelivery(delivery))
  } catch (error: any) {
    console.error("Error updating delivery:", error)
    yield put(setError(error.message || "Error al actualizar la entrega"))
  } finally {
    yield put(setLoading(false))
  }
}

function* deleteDeliverySaga(action: PayloadAction<string>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    yield call(deliveriesApi.delete, action.payload)
    yield put(removeDelivery(action.payload))
  } catch (error: any) {
    console.error("Error deleting delivery:", error)
    yield put(setError(error.message || "Error al eliminar la entrega"))
  } finally {
    yield put(setLoading(false))
  }
}

function* markAsDeliveredSaga(action: PayloadAction<string>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const delivery: Delivery = yield call(
      deliveriesApi.markAsDelivered,
      action.payload
    )
    yield put(updateDelivery(delivery))
  } catch (error: any) {
    console.error("Error marking delivery as delivered:", error)
    yield put(setError(error.message || "Error al marcar la entrega como entregada"))
  } finally {
    yield put(setLoading(false))
  }
}

// Watcher saga
export default function* deliveriesSaga() {
  yield takeLatest(FETCH_DELIVERIES, fetchDeliveriesSaga)
  yield takeLatest(CREATE_DELIVERY, createDeliverySaga)
  yield takeLatest(UPDATE_DELIVERY, updateDeliverySaga)
  yield takeLatest(DELETE_DELIVERY, deleteDeliverySaga)
  yield takeLatest(MARK_AS_DELIVERED, markAsDeliveredSaga)
}

