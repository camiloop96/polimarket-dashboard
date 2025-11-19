import apiClient from "@/lib/api/client"

export interface Delivery {
  id: string
  saleId: string | null
  clientId: string
  client?: {
    id: string
    firstName: string
    lastName: string
    email: string
    phone: string
  }
  sale?: {
    id: string
    saleNumber: string
    total: number
  }
  address: string
  city: string | null
  postalCode: string | null
  latitude: number | null
  longitude: number | null
  status: string
  deliveredAt: string | null
  notes: string | null
  problemDescription: string | null
  companyId: string
  createdAt: string
  updatedAt: string
}

export interface CreateDeliveryDto {
  saleId?: string
  clientId: string
  address: string
  city?: string
  postalCode?: string
  latitude?: number
  longitude?: number
  notes?: string
}

export interface UpdateDeliveryDto {
  address?: string
  city?: string
  postalCode?: string
  latitude?: number
  longitude?: number
  status?: string
  notes?: string
  problemDescription?: string
}

export interface FilterDeliveryDto {
  status?: string
}

export const deliveriesApi = {
  getAll: async (filters?: FilterDeliveryDto): Promise<Delivery[]> => {
    const params = new URLSearchParams()
    if (filters?.status) {
      params.append("status", filters.status)
    }
    const queryString = params.toString()
    const url = `/deliveries${queryString ? `?${queryString}` : ""}`
    const response = await apiClient.get<Delivery[]>(url)
    return response.data
  },

  getById: async (id: string): Promise<Delivery> => {
    const response = await apiClient.get<Delivery>(`/deliveries/${id}`)
    return response.data
  },

  create: async (data: CreateDeliveryDto): Promise<Delivery> => {
    const response = await apiClient.post<Delivery>("/deliveries", data)
    return response.data
  },

  update: async (id: string, data: UpdateDeliveryDto): Promise<Delivery> => {
    const response = await apiClient.patch<Delivery>(`/deliveries/${id}`, data)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/deliveries/${id}`)
  },

  markAsDelivered: async (id: string): Promise<Delivery> => {
    const response = await apiClient.patch<Delivery>(
      `/deliveries/${id}/mark-delivered`
    )
    return response.data
  },
}

