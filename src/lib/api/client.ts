import axios from "axios"

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:9006/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => {
    console.error('[API Request Error]', error)
    return Promise.reject(error)
  }
)

// Response interceptor for handling 401 errors and token refresh
apiClient.interceptors.response.use(
  (response) => {
    console.log(`[API Response] ${response.config.method?.toUpperCase()} ${response.config.url} - ${response.status}`)
    return response
  },
  async (error) => {
    const originalRequest = error.config

    if (error.response) {
      console.error(`[API Error] ${error.config.method?.toUpperCase()} ${error.config.url} - ${error.response.status}:`, error.response.data)
    } else if (error.request) {
      console.error(`[API Error] ${error.config.method?.toUpperCase()} ${error.config.url} - No response received:`, error.message)
    } else {
      console.error(`[API Error] ${error.config.method?.toUpperCase()} ${error.config.url}:`, error.message)
    }

    // If 401 and not already retrying
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        console.log('[API] Attempting to refresh token...')
        // Try to refresh the token
        await axios.post(
          `${import.meta.env.VITE_API_URL || "http://localhost:9006"}/auth/refresh`,
          {},
          { withCredentials: true }
        )

        console.log('[API] Token refreshed, retrying original request')
        // Retry the original request
        return apiClient(originalRequest)
      } catch (refreshError) {
        console.error('[API] Token refresh failed, redirecting to login')
        // If refresh fails, redirect to login
        window.location.href = "/login"
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default apiClient
