import apiClient from "@/lib/api/client"
import { Patient, CreatePatientDto, UpdatePatientDto } from "../types"

export const patientsApi = {
  getAll: async (): Promise<Patient[]> => {
    const response = await apiClient.get<Patient[]>("/patients")
    return response.data
  },

  search: async (query: string): Promise<Patient[]> => {
    const response = await apiClient.get<Patient[]>("/patients/search", {
      params: { q: query },
    })
    return response.data
  },

  getById: async (id: string): Promise<Patient> => {
    const response = await apiClient.get<Patient>(`/patients/${id}`)
    return response.data
  },

  create: async (data: CreatePatientDto): Promise<Patient> => {
    const response = await apiClient.post<Patient>("/patients", data)
    return response.data
  },

  update: async (id: string, data: UpdatePatientDto): Promise<Patient> => {
    const response = await apiClient.patch<Patient>(`/patients/${id}`, data)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/patients/${id}`)
  },
}

