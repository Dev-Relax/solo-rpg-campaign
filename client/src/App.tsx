import { Navigate, Route, Routes } from "react-router"
import "./App.css"
import LoadingSpinner from "./components/LoadingSpinner"
import { useAuth } from "./context/useAuth"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import DashboardPage from "./pages/DashBoard"
import HomePage from "./pages/HomePage"
import ProtectedRoute from "./components/ProtectedRoute"
import CampaignsPage from "./pages/CampaignPage"
import ProfilePage from "./pages/ProfilPage"
import CampaignDetailPage from "./pages/CampaignDetailPage"

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <Routes>
      {/* public routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/" />} />

      {/* protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/campaigns" element={<CampaignsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/campaigns/:id" element={<CampaignDetailPage />} />
      </Route>
    </Routes>
  )
}

export default App
