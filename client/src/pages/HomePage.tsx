import { Link } from "react-router"
import { useAuth } from "../context/useAuth"
import NavBar from "../components/NavBar"
import {
  BookOpen,
  Sparkles,
  Scroll,
  Users,
  Map,
  Dice6,
  ArrowRight,
  Star,
  Zap,
  Shield,
} from "lucide-react"

const HomePage = () => {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-base-200">
      <NavBar />

      {/* Hero Section */}
      <div className="hero min-h-screen bg-linear-to-r from-base-100 via-base-200 to-base-300 -mt-15 relative overflow-hidden pb-10">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/3 w-64 h-64 bg-accent rounded-full blur-3xl animate-float"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>

        <div className="hero-content text-center relative z-10 px-4 mb-10">
          <div className="max-w-4xl">
            {/* Floating Icons */}
            <div className="flex justify-center gap-8 mb-8 opacity-60">
              <Dice6 className="w-8 h-8 animate-float" />
              <Sparkles className="w-8 h-8 animate-float" style={{ animationDelay: "1s" }} />
              <Scroll className="w-8 h-8 animate-float" style={{ animationDelay: "2s" }} />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Your Epic Solo Adventure Awaits
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-base-content/80">
              Craft legendary campaigns, chronicle epic sessions, and let fate guide your journey
            </p>
            <p className="text-lg mb-8 text-base-content/60 max-w-2xl mx-auto">
              The ultimate companion for solo tabletop RPG adventurers. No DM needed—just you, your
              imagination, and the oracles of destiny.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {!user ? (
                <>
                  <Link to="/register" className="btn btn-primary btn-lg gap-2 group">
                    Begin Your Quest
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link to="/login" className="btn btn-outline btn-lg">
                    Login to Continue
                  </Link>
                </>
              ) : (
                <Link to="/dashboard" className="btn btn-primary btn-lg gap-2 group">
                  Enter Your Realm
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </div>

            {/* Stats */}
            <div className="stats stats-vertical lg:stats-horizontal shadow-xl mt-12 bg-base-100/50 backdrop-blur">
              <div className="stat">
                <div className="stat-figure text-primary">
                  <BookOpen className="w-8 h-8" />
                </div>
                <div className="stat-title">Campaigns Created</div>
                <div className="stat-value text-primary">1,234</div>
              </div>
              <div className="stat">
                <div className="stat-figure text-secondary">
                  <Scroll className="w-8 h-8" />
                </div>
                <div className="stat-title">Sessions Played</div>
                <div className="stat-value text-secondary">8,901</div>
              </div>
              <div className="stat">
                <div className="stat-figure text-accent">
                  <Users className="w-8 h-8" />
                </div>
                <div className="stat-title">Active Players</div>
                <div className="stat-value text-accent">567</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-primary rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-20 px-4 bg-base-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need for Solo Play
            </h2>
            <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
              Powerful tools designed specifically for the solo RPG experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature Cards */}
            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-primary/20 hover:border-primary">
              <div className="card-body">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-4">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className="card-title text-2xl">Campaign Management</h3>
                <p className="text-base-content/70">
                  Create rich, detailed campaigns with locations, NPCs, and plot threads. Track
                  everything in one organized space.
                </p>
                <div className="card-actions justify-start mt-4">
                  <div className="badge badge-primary gap-2">
                    <Star className="w-3 h-3" />
                    Popular
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-secondary/20 hover:border-secondary">
              <div className="card-body">
                <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="card-title text-2xl">Oracle System</h3>
                <p className="text-base-content/70">
                  11 powerful oracle tables to guide your story. Ask yes/no questions, generate plot
                  twists, and discover the unexpected.
                </p>
                <div className="card-actions justify-start mt-4">
                  <div className="badge badge-secondary gap-2">
                    <Zap className="w-3 h-3" />
                    Core Feature
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-accent/20 hover:border-accent">
              <div className="card-body">
                <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mb-4">
                  <Scroll className="w-8 h-8 text-accent" />
                </div>
                <h3 className="card-title text-2xl">Session Journaling</h3>
                <p className="text-base-content/70">
                  Chronicle your adventures with rich session notes. Auto-save oracle rolls and
                  track your story's evolution.
                </p>
                <div className="card-actions justify-start mt-4">
                  <div className="badge badge-accent gap-2">
                    <Shield className="w-3 h-3" />
                    Essential
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="card-body">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="card-title text-2xl">NPC Tracking</h3>
                <p className="text-base-content/70">
                  Keep detailed records of every character you meet. Track relationships,
                  motivations, and story connections.
                </p>
              </div>
            </div>

            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="card-body">
                <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center mb-4">
                  <Map className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="card-title text-2xl">Location Manager</h3>
                <p className="text-base-content/70">
                  Build your world one location at a time. Track where events happen and revisit
                  important places.
                </p>
              </div>
            </div>

            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="card-body">
                <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mb-4">
                  <Dice6 className="w-8 h-8 text-accent" />
                </div>
                <h3 className="card-title text-2xl">Export & Backup</h3>
                <p className="text-base-content/70">
                  Your data, your way. Export campaigns to JSON and keep backups of your epic
                  stories.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What is Solo RPG Section */}
      <div
        id="about"
        className="bg-linear-to-r from-primary/10 via-secondary/10 to-accent/10 py-20 px-4"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What is Solo RPG?</h2>
            <div className="w-24 h-1 bg-linear-to-r from-primary via-secondary to-accent mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6 text-lg">
                <p>
                  Solo RPG is a unique way to experience tabletop role-playing games on your own. No
                  game master needed—you are both the player and the storyteller.
                </p>
                <p>
                  Using oracle tables, random prompts, and your imagination, you create emergent
                  narratives that surprise and delight even yourself.
                </p>
                <p className="font-semibold text-primary">
                  It's like Choose Your Own Adventure meets creative writing meets traditional RPG
                  gameplay.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="alert alert-info">
                <Sparkles className="w-6 h-6" />
                <div>
                  <h3 className="font-bold">Perfect For:</h3>
                  <div className="text-sm">
                    Busy schedules, social anxiety, or pure creative freedom
                  </div>
                </div>
              </div>
              <div className="alert alert-success">
                <BookOpen className="w-6 h-6" />
                <div>
                  <h3 className="font-bold">Works With:</h3>
                  <div className="text-sm">D&D 5e, Pathfinder, Ironsworn, Starforged, and more</div>
                </div>
              </div>
              <div className="alert alert-warning">
                <Dice6 className="w-6 h-6" />
                <div>
                  <h3 className="font-bold">Oracle Guided:</h3>
                  <div className="text-sm">Let fate answer your questions and guide your story</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      {!user && (
        <div className="bg-base-100 py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Adventure?</h2>
            <p className="text-xl text-base-content/70 mb-8">
              Join hundreds of solo adventurers and begin your epic journey today
            </p>
            <Link to="/register" className="btn btn-primary btn-lg gap-2 group">
              Create Free Account
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="text-sm text-base-content/50 mt-4">
              No credit card required • Free forever • Start in 30 seconds
            </p>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer footer-center p-10 bg-base-200 text-base-content">
        <div className="grid grid-flow-col gap-4">
          <a className="link link-hover" href="#features">
            Features
          </a>
          <a className="link link-hover" href="#about">
            About
          </a>
          <a className="link link-hover">Privacy</a>
          <a className="link link-hover">Terms</a>
        </div>
        <div>
          <div className="grid grid-flow-col gap-4">
            <a className="link">
              <BookOpen className="w-6 h-6" />
            </a>
          </div>
        </div>
        <div>
          <p>© 2025 Solo RPG Campaign Journal - Your Personal Story Guide</p>
          <p className="text-sm text-base-content/50">Crafted with ✨ for solo adventurers</p>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
