import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { Appointment } from "../types"

interface AppointmentsState {
  appointments: Appointment[]
  isLoading: boolean
  error: string | null
}

const initialState: AppointmentsState = {
  appointments: [],
  isLoading: false,
  error: null,
}

const appointmentsSlice = createSlice({
  name: "appointments",
  initialState,
  reducers: {
    setAppointments: (state, action: PayloadAction<Appointment[]>) => {
      state.appointments = action.payload
    },
    addAppointment: (state, action: PayloadAction<Appointment>) => {
      state.appointments.unshift(action.payload)
    },
    updateAppointment: (state, action: PayloadAction<Appointment>) => {
      const index = state.appointments.findIndex(
        (apt) => apt.id === action.payload.id
      )
      if (index !== -1) {
        state.appointments[index] = action.payload
      }
    },
    removeAppointment: (state, action: PayloadAction<string>) => {
      state.appointments = state.appointments.filter(
        (apt) => apt.id !== action.payload
      )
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
  setAppointments,
  addAppointment,
  updateAppointment,
  removeAppointment,
  setLoading,
  setError,
} = appointmentsSlice.actions

export default appointmentsSlice.reducer

