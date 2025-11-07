import React, { useState } from "react"
import { useAuth } from "../context/useAuth"
import { useNavigate } from "react-router"
import NavBar from "../components/NavBar"
import {
  User,
  Mail,
  Calendar,
  Shield,
  Save,
  Trash2,
  Eye,
  EyeOff,
  AlertTriangle,
  Sparkles,
  BookOpen,
  Award,
  TrendingUp,
} from "lucide-react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { authService } from "../services/authService"
import { AxiosError } from "axios"

interface ProfileForm {
  username: string
  email: string
}

interface PasswordForm {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

const ProfilePage = () => {
  const { user, updateProfile, logout } = useAuth()
  const navigate = useNavigate()

  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    formState: { errors: profileErrors, isSubmitting: isProfileSubmitting },
  } = useForm<ProfileForm>({
    defaultValues: {
      username: user?.name || "",
      email: user?.email || "",
    },
  })

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    formState: { errors: passwordErrors, isSubmitting: isPasswordSubmitting },
    watch,
    reset: resetPasswordForm,
  } = useForm<PasswordForm>()

  const newPassword = watch("newPassword")

  // Mock stats (replace with real data from API)
  const stats = {
    campaignsCreated: 12,
    sessionsPlayed: 47,
    npcsCreated: 89,
    oracleRolls: 324,
    daysActive: 45,
    longestCampaign: "The Forgotten Realms",
  }

  const onUpdateProfile = async (data: ProfileForm) => {
    try {
      await updateProfile({ ...user!, ...data })
      toast.success("Profile updated successfully!")
    } catch (error) {
      console.error("Profile update error:", error)
    }
  }

  const onChangePassword = async (data: PasswordForm) => {
    try {
      await authService.updatePassword(data.currentPassword, data.newPassword)
      toast.success("Password changed successfully!")
      resetPasswordForm()
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.message || "Failed to change password")
      }
    }
  }

  const handleDeleteAccount = async () => {
    try {
      setDeleteLoading(true)
      await authService.delete()
      toast.success("Account deleted successfully")
      await logout()
      navigate("/")
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.message || "Failed to delete account")
      }
    } finally {
      setDeleteLoading(false)
      setShowDeleteModal(false)
    }
  }

  if (!user) {
    navigate("/login")
    return null
  }

  return (
    <div className="min-h-screen bg-base-200">
      <NavBar />

      {/* Hero Section */}
      <div className="bg-linear-to-br from-primary/20 via-secondary/20 to-accent/20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-10 right-10 w-80 h-80 bg-secondary rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Avatar */}
            <div className="relative">
              <div className="avatar avatar-placeholder">
                <div className="bg-primary text-primary-content w-32 h-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
                  <span className="text-5xl">{user.name?.charAt(0).toUpperCase()}</span>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 badge badge-secondary badge-lg gap-2">
                <Sparkles className="w-4 h-4" />
                Adventurer
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                {user.name}
              </h1>
              <div className="flex flex-col sm:flex-row gap-4 items-center md:items-start justify-center md:justify-start text-base-content/70 mb-4">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  {user.email}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Joined {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                </div>
              </div>

              {/* Achievement Badges */}
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <div className="badge badge-primary gap-2">
                  <BookOpen className="w-3 h-3" />
                  Campaign Master
                </div>
                <div className="badge badge-secondary gap-2">
                  <Award className="w-3 h-3" />
                  Oracle Seeker
                </div>
                <div className="badge badge-accent gap-2">
                  <TrendingUp className="w-3 h-3" />
                  Active Chronicler
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Stats */}
          <div className="lg:col-span-1 space-y-6">
            {/* Stats Card */}
            <div className="card bg-base-100 shadow-xl border-2 border-primary/20">
              <div className="card-body">
                <h2 className="card-title text-2xl mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  Your Journey
                </h2>

                <div className="space-y-4">
                  <div className="stat bg-base-200 rounded-lg">
                    <div className="stat-title">Campaigns</div>
                    <div className="stat-value text-primary">{stats.campaignsCreated}</div>
                    <div className="stat-desc">Worlds created</div>
                  </div>

                  <div className="stat bg-base-200 rounded-lg">
                    <div className="stat-title">Sessions</div>
                    <div className="stat-value text-secondary">{stats.sessionsPlayed}</div>
                    <div className="stat-desc">Adventures logged</div>
                  </div>

                  <div className="stat bg-base-200 rounded-lg">
                    <div className="stat-title">NPCs</div>
                    <div className="stat-value text-accent">{stats.npcsCreated}</div>
                    <div className="stat-desc">Characters met</div>
                  </div>

                  <div className="stat bg-base-200 rounded-lg">
                    <div className="stat-title">Oracle Rolls</div>
                    <div className="stat-value text-info">{stats.oracleRolls}</div>
                    <div className="stat-desc">Fate consulted</div>
                  </div>
                </div>

                <div className="divider"></div>

                <div className="alert alert-info">
                  <Sparkles className="w-5 h-5" />
                  <div>
                    <div className="font-bold">Longest Campaign</div>
                    <div className="text-sm">{stats.longestCampaign}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-lg mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => navigate("/campaigns")}
                    className="btn btn-primary w-full justify-start gap-2"
                  >
                    <BookOpen className="w-4 h-4" />
                    View Campaigns
                  </button>
                  <button
                    onClick={() => navigate("/oracle")}
                    className="btn btn-secondary w-full justify-start gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Use Oracle
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Settings */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Information */}
            <div className="card bg-base-100 shadow-xl border-2 border-secondary/20">
              <div className="card-body">
                <h2 className="card-title text-2xl mb-4">
                  <User className="w-6 h-6 text-secondary" />
                  Profile Information
                </h2>

                <form onSubmit={handleSubmitProfile(onUpdateProfile)} className="space-y-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Username</span>
                    </label>
                    <input
                      type="text"
                      className={`input input-bordered ${
                        profileErrors.username ? "input-error" : ""
                      }`}
                      {...registerProfile("username", {
                        required: "Username is required",
                        minLength: {
                          value: 3,
                          message: "Username must be at least 3 characters",
                        },
                      })}
                    />
                    {profileErrors.username && (
                      <label className="label">
                        <span className="label-text-alt text-error">
                          {profileErrors.username.message}
                        </span>
                      </label>
                    )}
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Email</span>
                    </label>
                    <input
                      type="email"
                      className={`input input-bordered ${profileErrors.email ? "input-error" : ""}`}
                      {...registerProfile("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                    />
                    {profileErrors.email && (
                      <label className="label">
                        <span className="label-text-alt text-error">
                          {profileErrors.email.message}
                        </span>
                      </label>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isProfileSubmitting}
                    className="btn btn-secondary gap-2"
                  >
                    {isProfileSubmitting ? (
                      <span className="loading loading-spinner loading-sm"></span>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        Save Changes
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Change Password */}
            <div className="card bg-base-100 shadow-xl border-2 border-accent/20">
              <div className="card-body">
                <h2 className="card-title text-2xl mb-4">
                  <Shield className="w-6 h-6 text-accent" />
                  Change Password
                </h2>

                <form onSubmit={handleSubmitPassword(onChangePassword)} className="space-y-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Current Password</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        className={`input input-bordered w-full pr-12 ${
                          passwordErrors.currentPassword ? "input-error" : ""
                        }`}
                        {...registerPassword("currentPassword", {
                          required: "Current password is required",
                        })}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-ghost btn-sm btn-circle"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      >
                        {showCurrentPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {passwordErrors.currentPassword && (
                      <label className="label">
                        <span className="label-text-alt text-error">
                          {passwordErrors.currentPassword.message}
                        </span>
                      </label>
                    )}
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">New Password</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? "text" : "password"}
                        className={`input input-bordered w-full pr-12 ${
                          passwordErrors.newPassword ? "input-error" : ""
                        }`}
                        {...registerPassword("newPassword", {
                          required: "New password is required",
                          minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                          },
                        })}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-ghost btn-sm btn-circle"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                      >
                        {showNewPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {passwordErrors.newPassword && (
                      <label className="label">
                        <span className="label-text-alt text-error">
                          {passwordErrors.newPassword.message}
                        </span>
                      </label>
                    )}
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Confirm New Password</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        className={`input input-bordered w-full pr-12 ${
                          passwordErrors.confirmPassword ? "input-error" : ""
                        }`}
                        {...registerPassword("confirmPassword", {
                          required: "Please confirm your password",
                          validate: (value) => value === newPassword || "Passwords do not match",
                        })}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-ghost btn-sm btn-circle"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {passwordErrors.confirmPassword && (
                      <label className="label">
                        <span className="label-text-alt text-error">
                          {passwordErrors.confirmPassword.message}
                        </span>
                      </label>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isPasswordSubmitting}
                    className="btn btn-accent gap-2"
                  >
                    {isPasswordSubmitting ? (
                      <span className="loading loading-spinner loading-sm"></span>
                    ) : (
                      <>
                        <Shield className="w-4 h-4" />
                        Update Password
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="card bg-base-100 shadow-xl border-2 border-error/50">
              <div className="card-body">
                <h2 className="card-title text-2xl mb-4 text-error">
                  <AlertTriangle className="w-6 h-6" />
                  Danger Zone
                </h2>

                <div className="alert alert-warning mb-4">
                  <AlertTriangle className="w-5 h-5" />
                  <div>
                    <div className="font-bold">Warning</div>
                    <div className="text-sm">
                      Deleting your account is permanent and cannot be undone. All your campaigns,
                      sessions, and NPCs will be permanently deleted.
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="btn btn-error gap-2 w-full sm:w-auto"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-error/20 rounded-lg">
                <AlertTriangle className="w-8 h-8 text-error" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-2xl mb-2">Delete Account</h3>
                <p className="text-base-content/70">
                  Are you absolutely sure you want to delete your account? This action cannot be
                  undone.
                </p>
                <div className="alert alert-error mt-4">
                  <span className="text-sm">
                    You will lose access to {stats.campaignsCreated} campaigns,{" "}
                    {stats.sessionsPlayed} sessions, and {stats.npcsCreated} NPCs.
                  </span>
                </div>
              </div>
            </div>

            <div className="modal-action">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={deleteLoading}
                className="btn btn-ghost"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleteLoading}
                className="btn btn-error"
              >
                {deleteLoading ? (
                  <span className="loading loading-spinner loading-sm"></span>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Delete Permanently
                  </>
                )}
              </button>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button onClick={() => setShowDeleteModal(false)}>close</button>
          </form>
        </dialog>
      )}
    </div>
  )
}

export default ProfilePage
