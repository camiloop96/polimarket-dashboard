import { call, put, takeLatest } from "redux-saga/effects"
import { PayloadAction } from "@reduxjs/toolkit"
import { appointmentsApi } from "../api/appointments.api"
import {
  setAppointments,
  addAppointment,
  updateAppointment,
  removeAppointment,
  setLoading,
  setError,
} from "./appointmentsSlice"
import { Appointment, CreateAppointmentDto, UpdateAppointmentDto } from "../types"

// Action types
const FETCH_APPOINTMENTS = "appointments/fetch"
const CREATE_APPOINTMENT = "appointments/create"
const UPDATE_APPOINTMENT = "appointments/update"
const DELETE_APPOINTMENT = "appointments/delete"

// Action creators
export const fetchAppointments = () => ({
  type: FETCH_APPOINTMENTS,
})

export const createAppointment = (data: CreateAppointmentDto) => ({
  type: CREATE_APPOINTMENT,
  payload: data,
})

export const updateAppointmentAction = (id: string, data: UpdateAppointmentDto) => ({
  type: UPDATE_APPOINTMENT,
  payload: { id, data },
})

export const deleteAppointment = (id: string) => ({
  type: DELETE_APPOINTMENT,
  payload: id,
})

// Sagas
function* fetchAppointmentsSaga() {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const appointments: Appointment[] = yield call(appointmentsApi.getAll)
    yield put(setAppointments(appointments))
  } catch (error: any) {
    yield put(setError(error.message || "Error al cargar las citas"))
  } finally {
    yield put(setLoading(false))
  }
}

function* createAppointmentSaga(action: PayloadAction<CreateAppointmentDto>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const appointment: Appointment = yield call(
      appointmentsApi.create,
      action.payload
    )
    yield put(addAppointment(appointment))
    
    // Redirect will be handled by the component
    if (typeof window !== "undefined") {
      window.location.href = "/appointments"
    }
  } catch (error: any) {
    yield put(setError(error.message || "Error al crear la cita"))
    throw error
  } finally {
    yield put(setLoading(false))
  }
}

function* updateAppointmentSaga(
  action: PayloadAction<{ id: string; data: UpdateAppointmentDto }>
) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const appointment: Appointment = yield call(
      appointmentsApi.update,
      action.payload.id,
      action.payload.data
    )
    yield put(updateAppointment(appointment))
  } catch (error: any) {
    yield put(setError(error.message || "Error al actualizar la cita"))
  } finally {
    yield put(setLoading(false))
  }
}

function* deleteAppointmentSaga(action: PayloadAction<string>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    yield call(appointmentsApi.delete, action.payload)
    yield put(removeAppointment(action.payload))
  } catch (error: any) {
    yield put(setError(error.message || "Error al eliminar la cita"))
  } finally {
    yield put(setLoading(false))
  }
}

// Watcher saga
export default function* appointmentsSaga() {
  yield takeLatest(FETCH_APPOINTMENTS, fetchAppointmentsSaga)
  yield takeLatest(CREATE_APPOINTMENT, createAppointmentSaga)
  yield takeLatest(UPDATE_APPOINTMENT, updateAppointmentSaga)
  yield takeLatest(DELETE_APPOINTMENT, deleteAppointmentSaga)
}

