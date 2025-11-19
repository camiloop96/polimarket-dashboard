import apiClient from "@/lib/api/client"
import {
  Appointment,
  CreateAppointmentDto,
  UpdateAppointmentDto,
  CheckAvailabilityDto,
  AvailabilityResponse,
} from "../types"

export const appointmentsApi = {
  getAll: async (): Promise<Appointment[]> => {
    const response = await apiClient.get<Appointment[]>("/appointments")
    return response.data
  },

  getById: async (id: string): Promise<Appointment> => {
    const response = await apiClient.get<Appointment>(`/appointments/${id}`)
    return response.data
  },

  create: async (data: CreateAppointmentDto): Promise<Appointment> => {
    const response = await apiClient.post<Appointment>("/appointments", data)
    return response.data
  },

  update: async (
    id: string,
    data: UpdateAppointmentDto
  ): Promise<Appointment> => {
    const response = await apiClient.patch<Appointment>(
      `/appointments/${id}`,
      data
    )
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/appointments/${id}`)
  },

  checkAvailability: async (
    data: CheckAvailabilityDto
  ): Promise<AvailabilityResponse> => {
    const response = await apiClient.post<AvailabilityResponse>(
      "/appointments/check-availability",
      data
    )
    return response.data
  },
}

