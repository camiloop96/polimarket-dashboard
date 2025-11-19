import apiClient from "@/lib/api/client"

export interface Client {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
  notes: string | null
  companyId: string
  createdAt: string
  updatedAt: string
}

export interface CreateClientDto {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city?: string
  postalCode?: string
  notes?: string
}

export interface UpdateClientDto {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  address?: string
  city?: string
  postalCode?: string
  notes?: string
}

export const clientsApi = {
  getAll: async (): Promise<Client[]> => {
    const response = await apiClient.get<Client[]>("/clients")
    return response.data
  },

  getById: async (id: string): Promise<Client> => {
    const response = await apiClient.get<Client>(`/clients/${id}`)
    return response.data
  },

  search: async (query: string): Promise<Client[]> => {
    const response = await apiClient.get<Client[]>("/clients/search", {
      params: { q: query },
    })
    return response.data
  },

  create: async (data: CreateClientDto): Promise<Client> => {
    const response = await apiClient.post<Client>("/clients", data)
    return response.data
  },

  update: async (id: string, data: UpdateClientDto): Promise<Client> => {
    const response = await apiClient.patch<Client>(`/clients/${id}`, data)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/clients/${id}`)
  },
}

