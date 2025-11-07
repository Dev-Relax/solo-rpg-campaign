import { useEffect, useReducer } from "react"
import { LoginCredentials, RegisterCredentials, User } from "../types"
import { authService } from "../services/authService"
import { AxiosError } from "axios"
import { AuthContext, AuthState } from "./useAuth"
import toast from "react-hot-toast"

type AuthAction =
  | { type: "AUTH_START" }
  | { type: "AUTH_SUCCESS"; payload: User }
  | { type: "AUTH_ERROR"; payload: string }
  | { type: "LOGOUT" }
  | { type: "UPDATE_USER"; payload: User }

const initialState: AuthState = {
  user: null,
  loading: true,
  error: null,
}

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "AUTH_START":
      return { ...state, loading: true, error: null }
    case "AUTH_SUCCESS":
      return { ...state, user: action.payload, loading: false, error: null }
    case "AUTH_ERROR":
      return { ...state, user: null, loading: false, error: action.payload }
    case "LOGOUT":
      return { ...state, user: null, loading: false, error: null }
    case "UPDATE_USER":
      return { ...state, user: action.payload }
    default:
      return state
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    const initAuth = async () => {
      const accessToken = localStorage.getItem("accessToken")
      if (!accessToken) {
        dispatch({ type: "AUTH_ERROR", payload: "No token found" })
        return
      }

      try {
        dispatch({ type: "AUTH_START" })
        const response = await authService.getMe()
        dispatch({ type: "AUTH_SUCCESS", payload: response })
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error: unknown) {
        try {
          const refreshResponse = await authService.refresh()
          console.log(refreshResponse)
          localStorage.setItem("accessToken", refreshResponse.accessToken)
          dispatch({ type: "AUTH_SUCCESS", payload: refreshResponse.user })
        } catch (error) {
          console.log("Logout error:", error)
          
        }
      }
    }

    initAuth()
  }, [])

  const login = async (credentials: LoginCredentials) => {
    try {
      dispatch({ type: "AUTH_START" })
      const response = await authService.login(credentials)

      localStorage.setItem("accessToken", response.accessToken)
      dispatch({ type: "AUTH_SUCCESS", payload: response.user })
      toast.success("Welcome back!")
    } catch (error) {
      if (error instanceof Error) {
        const message = error.message || "Login failed"
        dispatch({ type: "AUTH_ERROR", payload: message })
        toast.error(message)
        throw error
      }
    }
  }

  const register = async (credentials: RegisterCredentials) => {
    try {
      dispatch({ type: "AUTH_START" })

      const response = await authService.register(credentials)
      localStorage.setItem("accessToken", response.accessToken)

      dispatch({ type: "AUTH_SUCCESS", payload: response.user })
      toast.success("Welcome !")
    } catch (error) {
      if (error instanceof Error) {
        const message = error.message || "Registration failed"
        dispatch({ type: "AUTH_ERROR", payload: message })
        toast.error(message)
        throw error
      }
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (error) {
      if (error instanceof AxiosError) {
        throw new Error(error.response?.data?.message || "Logout failed")
      }
    } finally {
      localStorage.removeItem("accessToken")
      dispatch({ type: "LOGOUT" })
      toast.success("Logged out successfully")
    }
  }

  const updateProfile = async (updatedUser: User) => {
    try {
      const response = await authService.updateProfile(updatedUser)
      dispatch({ type: "UPDATE_USER", payload: response })
    } catch (error) {
      if (error instanceof Error) {
        const message = error.message || "Update failed"
        toast.error(message)
        throw error
      }
    }
  }

  const value = {
    ...state,
    login,
    register,
    logout,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
