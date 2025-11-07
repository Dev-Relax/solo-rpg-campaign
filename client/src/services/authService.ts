import { AuthResponse, LoginCredentials, RegisterCredentials, User } from "../types"
import api from "./api"

export const authService = {
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/auth/register", credentials)
    return data
  },
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/auth/login", credentials)
    return data
  },
  getMe: async (): Promise<User> => {
    const { data } = await api.get<{ success: boolean; user: User }>("/user/profile")
    return data.user
  },
  logout: async (): Promise<void> => {
    await api.post("/auth/logout")
  },
  refresh: async (): Promise<{ message: string; user: User; accessToken: string }> => {
    const { data } = await api.post("/auth/refresh")
    return data
  },
  updateProfile: async (userData: Partial<User>): Promise<User> => {
    const { data } = await api.put<{ success: boolean; user: User }>("/user/profile", userData)
    return data.user
  },
  updatePassword: async (currentPassword: string, newPassword: string): Promise<void> => {
    await api.put("/user/password", { currentPassword, newPassword })
  },
  delete: async (): Promise<void> => {
    await api.delete("/user/account")
  },
}
