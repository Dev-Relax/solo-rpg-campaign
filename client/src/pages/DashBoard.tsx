import React from "react"
import { useAuth } from "../context/useAuth"
import { useNavigate } from "react-router"
import { BookOpen, Sparkles, List } from "lucide-react"
import NavBar from "../components/NavBar"

const DashboardPage: React.FC = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-base-200">
      {/* Navbar */}
      <NavBar />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-3xl mb-4">Welcome back, {user?.name}! 👋</h2>
            <p className="text-base-content/70 mb-6">
              Choose where to begin your solo RPG adventure:
            </p>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* My Campaigns */}
              <div
                onClick={() => navigate("/campaigns")}
                className="card bg-primary text-primary-content cursor-pointer hover:shadow-2xl transition-all hover:scale-105"
              >
                <div className="card-body">
                  <List className="w-12 h-12 mb-3" />
                  <h3 className="card-title">My Campaigns</h3>
                  <p className="text-sm opacity-90">View and manage all your campaigns</p>
                </div>
              </div>

              {/* Oracle Tools */}
              <div
                onClick={() => navigate("/oracle")}
                className="card bg-warning text-warning-content cursor-pointer hover:shadow-2xl transition-all hover:scale-105"
              >
                <div className="card-body">
                  <Sparkles className="w-12 h-12 mb-3" />
                  <h3 className="card-title">Oracle Tools</h3>
                  <p className="text-sm opacity-90">Roll oracle tables for solo play inspiration</p>
                </div>
              </div>

              {/* Coming Soon */}
              <div className="card bg-base-300 text-base-content opacity-50">
                <div className="card-body">
                  <BookOpen className="w-12 h-12 mb-3" />
                  <h3 className="card-title">Quick Session</h3>
                  <p className="text-sm">Coming soon</p>
                  <div className="badge badge-ghost">In Development</div>
                </div>
              </div>
            </div>

            {/* Getting Started Section */}
            <div className="divider mt-8">Getting Started</div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="alert">
                <BookOpen className="w-6 h-6" />
                <div>
                  <h3 className="font-bold">Start Your First Campaign</h3>
                  <div className="text-sm">
                    Create a campaign and begin journaling your solo RPG adventures.
                  </div>
                </div>
              </div>

              <div className="alert alert-info">
                <Sparkles className="w-6 h-6" />
                <div>
                  <h3 className="font-bold">Use Oracle Tables</h3>
                  <div className="text-sm">
                    Let the dice guide your story with yes/no questions and random prompts.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
