import apiClient from "@/lib/api/client"

export interface Seller {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  photo: string | null
  status: string
  commissionRate: number
  notes: string | null
  companyId: string
  createdAt: string
  updatedAt: string
}

export interface PerformanceData {
  month: string
  sales: number
  count?: number
}

export interface CreateSellerDto {
  firstName: string
  lastName: string
  email: string
  phone: string
  photo?: string
  commissionRate?: number
  notes?: string
}

export interface UpdateSellerDto {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  photo?: string
  status?: string
  commissionRate?: number
  notes?: string
}

export const sellersApi = {
  getAll: async (): Promise<Seller[]> => {
    const response = await apiClient.get<Seller[]>("/sellers")
    return response.data
  },

  getById: async (id: string): Promise<Seller> => {
    const response = await apiClient.get<Seller>(`/sellers/${id}`)
    return response.data
  },

  getPerformance: async (
    id: string,
    month?: number,
    year?: number
  ): Promise<PerformanceData[]> => {
    const params = new URLSearchParams()
    if (month) params.append("month", month.toString())
    if (year) params.append("year", year.toString())
    const queryString = params.toString()
    const url = `/sellers/${id}/performance${queryString ? `?${queryString}` : ""}`
    try {
      const response = await apiClient.get<any>(url)
      // El backend devuelve un objeto, pero necesitamos un array para el gráfico
      // Por ahora, devolvemos un array vacío y usaremos mocks en el frontend
      // TODO: Ajustar el backend para devolver datos mensuales o crear endpoint separado
      return []
    } catch (error) {
      console.error("Error fetching performance:", error)
      return []
    }
  },

  create: async (data: CreateSellerDto): Promise<Seller> => {
    const response = await apiClient.post<Seller>("/sellers", data)
    return response.data
  },

  update: async (id: string, data: UpdateSellerDto): Promise<Seller> => {
    const response = await apiClient.patch<Seller>(`/sellers/${id}`, data)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/sellers/${id}`)
  },
}

