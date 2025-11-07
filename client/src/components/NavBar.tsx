import { Link } from "react-router"
import { useAuth } from "../context/useAuth"
import { useTheme } from "../context/useTheme"
import { BookOpen, Menu, Sparkles, Palette, LogOut, User } from "lucide-react"

const NavBar = () => {
  const { user, logout } = useAuth()
  const { theme, setTheme, themes } = useTheme()

  return (
    <div className="navbar bg-base-100/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <Menu className="w-5 h-5" />
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow bg-base-100 rounded-box w-52"
          >
            {user ? (
              <>
                <li>
                  <Link to="/dashboard">Dashboard</Link>
                </li>
                <li>
                  <Link to="/campaigns">Campaigns</Link>
                </li>
                <li>
                  <Link to="/oracle">
                    <Sparkles className="w-4 h-4" />
                    Oracle
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#about">About</a>
                </li>
              </>
            )}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost normal-case text-xl gap-2">
          <BookOpen className="w-6 h-6" />
          <span className="hidden sm:inline">Solo RPG Journal</span>
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {user ? (
            <>
              <li>
                <Link to="/dashboard">Dashboard</Link>
              </li>
              <li>
                <Link to="/campaigns">Campaigns</Link>
              </li>
              <li>
                <Link to="/oracle">
                  <Sparkles className="w-4 h-4" />
                  Oracle
                </Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <a href="#features">Features</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
            </>
          )}
        </ul>
      </div>

      <div className="navbar-end gap-2">
        {/* Theme Selector */}
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <Palette className="w-5 h-5" />
          </label>
          <ul
            tabIndex={0}
            className="dropdown-content z-1 menu p-2 shadow bg-base-100 rounded-box w-56 mt-4"
          >
            <li className="menu-title">
              <span>Choose Theme</span>
            </li>
            {themes.map((t) => (
              <li key={t.value}>
                <a onClick={() => setTheme(t.value)} className={theme === t.value ? "active" : ""}>
                  <span className="flex-1">{t.label}</span>
                  <span className="text-xs opacity-70">{t.colors}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {user ? (
          <div className="navbar-end gap-2">
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost">
                <div className="flex items-center gap-2">
                  <div className="avatar avatar-placeholder">
                    <div className="bg-primary text-primary-content w-8 rounded-full">
                      <span className="text-sm">{user?.name?.charAt(0).toUpperCase()}</span>
                    </div>
                  </div>
                  <span className="hidden sm:inline">{user?.name}</span>
                </div>
              </label>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow bg-base-100 rounded-box w-52"
              >
                <li>
                  <Link to="/profile">
                    <User className="w-4 h-4" />
                    Profile
                  </Link>
                </li>
                <li>
                  <a onClick={() => logout()}>
                    <LogOut className="w-4 h-4" />
                    Logout
                  </a>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost hidden sm:inline-flex">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary">
              Start Free
            </Link>
          </>
        )}
      </div>
    </div>
  )
}

export default NavBar
