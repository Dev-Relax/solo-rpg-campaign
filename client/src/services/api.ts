import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios"
import { authService } from "./authService"

const api: AxiosInstance = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
})

let csrfToken: string | null = null

export const getCsrfToken = async (): Promise<string> => {
  if (csrfToken) return csrfToken

  const response = await api.get("/auth/csrf-token")
  csrfToken = response.data.csrfToken
  return csrfToken as string
}

// Request interceptor to add auth token

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken")

  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    if (config.method && ["post", "put", "patch", "delete"].includes(config.method.toLowerCase())) {
      const token = await getCsrfToken()
      config.headers["x-csrf-token"] = token
    }
    const accessToken = localStorage.getItem("accessToken")
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

    // If 401 and not already retried, try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        // Try to refresh token
        const response = await authService.refresh()
        const newAccessToken = response.accessToken

        // Store new token
        localStorage.setItem("accessToken", newAccessToken)

        // Retry original request with new token
        if (originalRequest.headers) {
          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`
        }
        return api(originalRequest)
      } catch (refreshError) {
        // Refresh failed, clear tokens and redirect to login
        localStorage.removeItem("accessToken")
        window.location.href = "/login"
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default api
