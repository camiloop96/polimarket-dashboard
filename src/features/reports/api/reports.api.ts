import apiClient from "@/lib/api/client"

export interface SalesByCategory {
  name: string
  total: number
}

export interface MonthlyTrend {
  month: string
  total: number
}

export interface TopSeller {
  name: string
  total: number
  count?: number
}

export interface FilterReportDto {
  startDate?: string
  endDate?: string
  sellerId?: string
  categoryId?: string
  limit?: number
}

export const reportsApi = {
  getSalesByCategory: async (
    filters?: FilterReportDto
  ): Promise<SalesByCategory[]> => {
    const params = new URLSearchParams()
    if (filters?.startDate) params.append("startDate", filters.startDate)
    if (filters?.endDate) params.append("endDate", filters.endDate)
    if (filters?.sellerId) params.append("sellerId", filters.sellerId)
    if (filters?.categoryId) params.append("categoryId", filters.categoryId)
    const queryString = params.toString()
    const url = `/reports/sales-by-category${queryString ? `?${queryString}` : ""}`
    const response = await apiClient.get<SalesByCategory[]>(url)
    return response.data
  },

  getMonthlyTrend: async (
    filters?: FilterReportDto
  ): Promise<MonthlyTrend[]> => {
    const params = new URLSearchParams()
    if (filters?.startDate) params.append("startDate", filters.startDate)
    if (filters?.endDate) params.append("endDate", filters.endDate)
    if (filters?.sellerId) params.append("sellerId", filters.sellerId)
    if (filters?.categoryId) params.append("categoryId", filters.categoryId)
    const queryString = params.toString()
    const url = `/reports/monthly-trend${queryString ? `?${queryString}` : ""}`
    const response = await apiClient.get<MonthlyTrend[]>(url)
    return response.data
  },

  getTopSellers: async (
    filters?: FilterReportDto,
    limit: number = 10
  ): Promise<TopSeller[]> => {
    const params = new URLSearchParams()
    if (filters?.startDate) params.append("startDate", filters.startDate)
    if (filters?.endDate) params.append("endDate", filters.endDate)
    if (filters?.sellerId) params.append("sellerId", filters.sellerId)
    if (filters?.categoryId) params.append("categoryId", filters.categoryId)
    params.append("limit", limit.toString())
    const queryString = params.toString()
    const url = `/reports/top-sellers${queryString ? `?${queryString}` : ""}`
    const response = await apiClient.get<TopSeller[]>(url)
    return response.data
  },
}

