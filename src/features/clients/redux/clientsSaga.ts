import { call, put, takeLatest } from "redux-saga/effects"
import { PayloadAction } from "@reduxjs/toolkit"
import { clientsApi, Client, CreateClientDto, UpdateClientDto } from "../api/clients.api"
import {
  setClients,
  addClient,
  updateClient,
  removeClient,
  setLoading,
  setError,
} from "./clientsSlice"

// Action types
const FETCH_CLIENTS = "clients/fetch"
const CREATE_CLIENT = "clients/create"
const UPDATE_CLIENT = "clients/update"
const DELETE_CLIENT = "clients/delete"
const SEARCH_CLIENTS = "clients/search"

// Action creators
export const fetchClients = () => ({
  type: FETCH_CLIENTS,
})

export const createClient = (data: CreateClientDto) => ({
  type: CREATE_CLIENT,
  payload: data,
})

export const updateClientAction = (id: string, data: UpdateClientDto) => ({
  type: UPDATE_CLIENT,
  payload: { id, data },
})

export const deleteClient = (id: string) => ({
  type: DELETE_CLIENT,
  payload: id,
})

export const searchClients = (query: string) => ({
  type: SEARCH_CLIENTS,
  payload: query,
})

// Sagas
function* fetchClientsSaga() {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const clients: Client[] = yield call(clientsApi.getAll)
    yield put(setClients(clients))
  } catch (error: any) {
    console.error("Error fetching clients:", error)
    yield put(setError(error.message || "Error al cargar los clientes"))
  } finally {
    yield put(setLoading(false))
  }
}

function* createClientSaga(action: PayloadAction<CreateClientDto>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const client: Client = yield call(clientsApi.create, action.payload)
    yield put(addClient(client))
  } catch (error: any) {
    console.error("Error creating client:", error)
    yield put(setError(error.message || "Error al crear el cliente"))
  } finally {
    yield put(setLoading(false))
  }
}

function* updateClientSaga(
  action: PayloadAction<{ id: string; data: UpdateClientDto }>
) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const client: Client = yield call(
      clientsApi.update,
      action.payload.id,
      action.payload.data
    )
    yield put(updateClient(client))
  } catch (error: any) {
    console.error("Error updating client:", error)
    yield put(setError(error.message || "Error al actualizar el cliente"))
  } finally {
    yield put(setLoading(false))
  }
}

function* deleteClientSaga(action: PayloadAction<string>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    yield call(clientsApi.delete, action.payload)
    yield put(removeClient(action.payload))
  } catch (error: any) {
    console.error("Error deleting client:", error)
    yield put(setError(error.message || "Error al eliminar el cliente"))
  } finally {
    yield put(setLoading(false))
  }
}

function* searchClientsSaga(action: PayloadAction<string>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const clients: Client[] = yield call(clientsApi.search, action.payload)
    yield put(setClients(clients))
  } catch (error: any) {
    console.error("Error searching clients:", error)
    yield put(setError(error.message || "Error al buscar clientes"))
  } finally {
    yield put(setLoading(false))
  }
}

// Watcher saga
export default function* clientsSaga() {
  yield takeLatest(FETCH_CLIENTS, fetchClientsSaga)
  yield takeLatest(CREATE_CLIENT, createClientSaga)
  yield takeLatest(UPDATE_CLIENT, updateClientSaga)
  yield takeLatest(DELETE_CLIENT, deleteClientSaga)
  yield takeLatest(SEARCH_CLIENTS, searchClientsSaga)
}

