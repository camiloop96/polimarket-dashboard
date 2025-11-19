import apiClient from "@/lib/api/client"

export interface Supplier {
  id: string
  name: string
  contactName: string | null
  email: string | null
  phone: string | null
  address: string | null
  rating: number
  notes: string | null
  companyId: string
  createdAt: string
  updatedAt: string
  orders?: SupplierOrder[]
}

export interface SupplierOrder {
  id: string
  orderNumber: string
  supplierId: string
  total: number
  status: string
  orderedAt: string | null
  receivedAt: string | null
  notes: string | null
  companyId: string
  createdAt: string
  updatedAt: string
  items?: SupplierOrderItem[]
}

export interface SupplierOrderItem {
  id: string
  orderId: string
  productId: string
  productName: string
  quantity: number
  unitPrice: number
  total: number
}

export interface CreateSupplierDto {
  name: string
  contactName?: string
  email?: string
  phone?: string
  address?: string
  rating?: number
  notes?: string
}

export interface UpdateSupplierDto {
  name?: string
  contactName?: string
  email?: string
  phone?: string
  address?: string
  rating?: number
  notes?: string
}

export interface CreateSupplierOrderDto {
  supplierId: string
  items: Array<{
    productId: string
    productName: string
    quantity: number
    unitPrice: number
  }>
  notes?: string
}

export const suppliersApi = {
  getAll: async (): Promise<Supplier[]> => {
    const response = await apiClient.get<Supplier[]>("/suppliers")
    return response.data
  },

  getById: async (id: string): Promise<Supplier> => {
    const response = await apiClient.get<Supplier>(`/suppliers/${id}`)
    return response.data
  },

  getOrderHistory: async (id: string): Promise<SupplierOrder[]> => {
    const response = await apiClient.get<SupplierOrder[]>(`/suppliers/${id}/orders`)
    return response.data
  },

  create: async (data: CreateSupplierDto): Promise<Supplier> => {
    const response = await apiClient.post<Supplier>("/suppliers", data)
    return response.data
  },

  update: async (id: string, data: UpdateSupplierDto): Promise<Supplier> => {
    const response = await apiClient.patch<Supplier>(`/suppliers/${id}`, data)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/suppliers/${id}`)
  },

  createOrder: async (
    supplierId: string,
    data: CreateSupplierOrderDto
  ): Promise<SupplierOrder> => {
    const response = await apiClient.post<SupplierOrder>(
      `/suppliers/${supplierId}/orders`,
      data
    )
    return response.data
  },

  receiveOrder: async (orderId: string): Promise<SupplierOrder> => {
    const response = await apiClient.patch<SupplierOrder>(
      `/suppliers/orders/${orderId}/receive`
    )
    return response.data
  },
}

