import { createContext, useContext } from "react"

export type Theme = "dark" | "light" | "synthwave" | "cyberpunk" | "valentne" | "coffee"

export interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  themes: { value: Theme; label: string; colors: string }[]
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}
