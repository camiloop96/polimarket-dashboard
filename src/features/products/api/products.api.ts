import apiClient from "@/lib/api/client"

export interface Category {
  id: string
  name: string
  companyId: string
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  name: string
  sku: string
  description: string
  image: string | null
  categoryId: string
  category?: Category
  price: number
  cost: number
  stock: number
  minStock: number
  unit: string
  active: boolean
  companyId: string
  createdAt: string
  updatedAt: string
}

export interface CreateProductDto {
  name: string
  sku: string
  description?: string
  image?: string
  categoryId: string
  price: number
  cost: number
  stock: number
  minStock: number
  unit?: string
  active?: boolean
}

export interface UpdateProductDto {
  name?: string
  sku?: string
  description?: string
  image?: string
  categoryId?: string
  price?: number
  cost?: number
  stock?: number
  minStock?: number
  unit?: string
  active?: boolean
}

export interface FilterProductDto {
  categoryId?: string
  active?: boolean
  lowStock?: boolean
  search?: string
}

export const productsApi = {
  getAll: async (filters?: FilterProductDto): Promise<Product[]> => {
    const response = await apiClient.get<Product[]>("/products", {
      params: filters,
    })
    return response.data
  },

  getById: async (id: string): Promise<Product> => {
    const response = await apiClient.get<Product>(`/products/${id}`)
    return response.data
  },

  create: async (data: CreateProductDto): Promise<Product> => {
    const response = await apiClient.post<Product>("/products", data)
    return response.data
  },

  update: async (id: string, data: UpdateProductDto): Promise<Product> => {
    const response = await apiClient.patch<Product>(`/products/${id}`, data)
    return response.data
  },

  updateStock: async (id: string, quantity: number): Promise<Product> => {
    const response = await apiClient.patch<Product>(`/products/${id}/stock`, {
      quantity,
    })
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/products/${id}`)
  },
}

export const categoriesApi = {
  getAll: async (): Promise<Category[]> => {
    const response = await apiClient.get<Category[]>("/categories")
    return response.data
  },

  getById: async (id: string): Promise<Category> => {
    const response = await apiClient.get<Category>(`/categories/${id}`)
    return response.data
  },

  create: async (data: { name: string }): Promise<Category> => {
    const response = await apiClient.post<Category>("/categories", data)
    return response.data
  },

  update: async (id: string, data: { name: string }): Promise<Category> => {
    const response = await apiClient.patch<Category>(`/categories/${id}`, data)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/categories/${id}`)
  },
}

