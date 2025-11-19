import apiClient from "@/lib/api/client"

export interface DashboardMetrics {
  salesToday: number
  criticalStock: number
  pendingDeliveries: number
  activeSellers: number
}

export interface WeeklySale {
  date: string
  total: number
}

export interface RecentSale {
  id: string
  saleNumber: string
  clientId: string
  client: {
    id: string
    firstName: string
    lastName: string
  }
  sellerId: string
  seller: {
    id: string
    firstName: string
    lastName: string
  }
  subtotal: number
  discount: number
  tax: number
  total: number
  status: string
  notes: string | null
  companyId: string
  createdAt: string
  updatedAt: string
  items?: any[]
}

export interface Alert {
  id: number
  type: string
  message: string
  severity: string
  count?: number
}

export const dashboardApi = {
  getMetrics: async (): Promise<DashboardMetrics> => {
    const response = await apiClient.get<DashboardMetrics>("/dashboard/metrics")
    return response.data
  },

  getWeeklySales: async (): Promise<WeeklySale[]> => {
    const response = await apiClient.get<WeeklySale[]>("/dashboard/weekly-sales")
    return response.data
  },

  getRecentSales: async (): Promise<RecentSale[]> => {
    const response = await apiClient.get<RecentSale[]>("/dashboard/recent-sales")
    return response.data
  },

  getAlerts: async (): Promise<Alert[]> => {
    const response = await apiClient.get<Alert[]>("/dashboard/alerts")
    return response.data
  },
}

