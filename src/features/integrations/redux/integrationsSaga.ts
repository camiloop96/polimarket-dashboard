import { call, put, takeEvery, takeLatest } from "redux-saga/effects"
import { integrationsApi } from "../api/integrations.api"
import {
  setWhatsAppConnection,
  setBotConfiguration,
  setLoading,
  setError,
  clearConnection,
} from "./integrationsSlice"
import {
  WhatsAppConnection,
  BotConfiguration,
} from "../types"

// Action types
const FETCH_WHATSAPP_CONNECTION = "integrations/fetchWhatsAppConnection"
const SAVE_WHATSAPP_CONNECTION = "integrations/saveWhatsAppConnection"
const TEST_WHATSAPP_CONNECTION = "integrations/testWhatsAppConnection"
const DELETE_WHATSAPP_CONNECTION = "integrations/deleteWhatsAppConnection"
const FETCH_BOT_CONFIGURATION = "integrations/fetchBotConfiguration"
const SAVE_BOT_CONFIGURATION = "integrations/saveBotConfiguration"

// Action creators
export const fetchWhatsAppConnection = () => ({
  type: FETCH_WHATSAPP_CONNECTION,
})

export const saveWhatsAppConnection = (connection: WhatsAppConnection) => ({
  type: SAVE_WHATSAPP_CONNECTION,
  payload: connection,
})

export const testWhatsAppConnection = (connectionId: string) => ({
  type: TEST_WHATSAPP_CONNECTION,
  payload: connectionId,
})

export const deleteWhatsAppConnection = (connectionId: string) => ({
  type: DELETE_WHATSAPP_CONNECTION,
  payload: connectionId,
})

export const fetchBotConfiguration = () => ({
  type: FETCH_BOT_CONFIGURATION,
})

export const saveBotConfiguration = (config: BotConfiguration) => ({
  type: SAVE_BOT_CONFIGURATION,
  payload: config,
})

// Sagas
function* fetchWhatsAppConnectionSaga() {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const connection: WhatsAppConnection | null = yield call(
      integrationsApi.getWhatsAppConnection
    )
    if (connection) {
      yield put(setWhatsAppConnection(connection))
    } else {
      yield put(setWhatsAppConnection(null as any))
    }
  } catch (error: any) {
    yield put(setError(error.message || "Error al obtener la conexión"))
  } finally {
    yield put(setLoading(false))
  }
}

function* saveWhatsAppConnectionSaga(action: {
  type: string
  payload: WhatsAppConnection
}) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const connection: WhatsAppConnection = yield call(
      integrationsApi.saveWhatsAppConnection,
      action.payload
    )
    yield put(setWhatsAppConnection(connection))
  } catch (error: any) {
    yield put(setError(error.message || "Error al guardar la conexión"))
  } finally {
    yield put(setLoading(false))
  }
}

function* testWhatsAppConnectionSaga(action: {
  type: string
  payload: string
}) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const result: { success: boolean; message?: string } = yield call(
      integrationsApi.testWhatsAppConnection,
      action.payload
    )
    if (result.success) {
      // Refrescar la conexión después de una prueba exitosa
      yield call(fetchWhatsAppConnectionSaga)
    } else {
      yield put(setError(result.message || "Error en la prueba de conexión"))
    }
  } catch (error: any) {
    yield put(setError(error.message || "Error al probar la conexión"))
  } finally {
    yield put(setLoading(false))
  }
}

function* deleteWhatsAppConnectionSaga(action: {
  type: string
  payload: string
}) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    yield call(integrationsApi.deleteWhatsAppConnection, action.payload)
    yield put(clearConnection())
  } catch (error: any) {
    yield put(setError(error.message || "Error al eliminar la conexión"))
  } finally {
    yield put(setLoading(false))
  }
}

function* fetchBotConfigurationSaga() {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const config: BotConfiguration | null = yield call(
      integrationsApi.getBotConfiguration
    )
    if (config) {
      yield put(setBotConfiguration(config))
    } else {
      yield put(setBotConfiguration(null as any))
    }
  } catch (error: any) {
    yield put(setError(error.message || "Error al obtener la configuración"))
  } finally {
    yield put(setLoading(false))
  }
}

function* saveBotConfigurationSaga(action: {
  type: string
  payload: BotConfiguration
}) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const config: BotConfiguration = yield call(
      integrationsApi.saveBotConfiguration,
      action.payload
    )
    yield put(setBotConfiguration(config))
  } catch (error: any) {
    yield put(setError(error.message || "Error al guardar la configuración"))
  } finally {
    yield put(setLoading(false))
  }
}

// Watcher saga
export default function* integrationsSaga() {
  yield takeLatest(FETCH_WHATSAPP_CONNECTION, fetchWhatsAppConnectionSaga)
  yield takeLatest(SAVE_WHATSAPP_CONNECTION, saveWhatsAppConnectionSaga)
  yield takeEvery(TEST_WHATSAPP_CONNECTION, testWhatsAppConnectionSaga)
  yield takeLatest(DELETE_WHATSAPP_CONNECTION, deleteWhatsAppConnectionSaga)
  yield takeLatest(FETCH_BOT_CONFIGURATION, fetchBotConfigurationSaga)
  yield takeLatest(SAVE_BOT_CONFIGURATION, saveBotConfigurationSaga)
}

