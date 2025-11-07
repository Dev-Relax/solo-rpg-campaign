import React, { useState, useEffect } from "react"
import { useNavigate } from "react-router"
import { campaignService } from "../services/campaignService"
import { Campaign } from "../types"
import CampaignCard from "../components/CampaignCard"
import CampaignModal from "../components/CampaignModal"
import ConfirmModal from "../components/ConfirmModal"
import { BookOpen, Plus, Loader2 } from "lucide-react"
import toast from "react-hot-toast"
import NavBar from "../components/NavBar"

const CampaignsPage: React.FC = () => {
  const navigate = useNavigate()

  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)

  // Modal states
  const [showCampaignModal, setShowCampaignModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [modalMode, setModalMode] = useState<"create" | "edit">("create")
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  useEffect(() => {
    loadCampaigns()
  }, [])

  const loadCampaigns = async () => {
    try {
      setLoading(true)

      const data = await campaignService.getCampaigns()

      setCampaigns(data)
    } catch (err) {
      console.log(err)
      if (err instanceof Error) {
        console.error("Failed to load campaigns:", err.message)
        toast.error("Failed to load campaigns")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleCreateClick = () => {
    setModalMode("create")
    setSelectedCampaign(null)
    setShowCampaignModal(true)
  }

  const handleEditClick = (campaign: Campaign) => {
    setModalMode("edit")
    setSelectedCampaign(campaign)
    setShowCampaignModal(true)
  }

  const handleDeleteClick = (campaign: Campaign) => {
    setSelectedCampaign(campaign)
    setShowDeleteModal(true)
  }

  const handleCampaignClick = (campaign: Campaign) => {
    navigate(`/campaigns/${campaign._id}`)
  }

  const handleSaveCampaign = async (data: { title: string; description?: string }) => {
    try {
      if (modalMode === "create") {
        const newCampaign = await campaignService.createCampaign(data)
        setCampaigns([newCampaign, ...campaigns])
        toast.success("Campaign created successfully!")
      } else if (selectedCampaign) {
        const updatedCampaign = await campaignService.updateCampaign(selectedCampaign._id, data)
        setCampaigns(campaigns.map((c) => (c._id === updatedCampaign._id ? updatedCampaign : c)))
        toast.success("Campaign updated successfully!")
      }
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message || "Failed to save campaign")
      }

      throw err
    }
  }

  const handleConfirmDelete = async () => {
    if (!selectedCampaign) return

    try {
      setDeleteLoading(true)
      await campaignService.deleteCampaign(selectedCampaign._id)
      setCampaigns(campaigns.filter((c) => c._id !== selectedCampaign._id))
      setShowDeleteModal(false)
      setSelectedCampaign(null)
      toast.success("Campaign deleted successfully!")
    } catch (err: unknown) {
      console.error("Failed to delete campaign:", err)
      toast.error("Failed to delete campaign")
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-base-200">
      {/* Navbar */}
      <NavBar />

      {/* Content */}
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Campaigns</h1>
            <p className="text-base-content/70">
              {campaigns.length === 0
                ? "Create your first campaign to begin your solo RPG journey"
                : `${campaigns.length} campaign${campaigns.length !== 1 ? "s" : ""}`}
            </p>
          </div>
          {campaigns.length <= 0 && (
            <button onClick={handleCreateClick} className="btn btn-primary gap-2">
              <Plus className="w-5 h-5" />
              New Campaign
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : campaigns.length === 0 ? (
          /* Empty State */
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body items-center text-center py-16">
              <BookOpen className="w-24 h-24 text-base-content/30 mb-4" />
              <h2 className="card-title text-2xl mb-2">No Campaigns Yet</h2>
              <p className="text-base-content/70 mb-6 max-w-md">
                Start your solo RPG adventure by creating your first campaign. Track sessions, NPCs,
                and let the oracles guide your story!
              </p>
              <button onClick={handleCreateClick} className="btn btn-primary">
                Create First Campaign
              </button>
            </div>
          </div>
        ) : (
          /* Campaigns Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all cursor-pointer border border-base-300 hover:border-primary"
              onClick={handleCreateClick}
            >
              <div className="card-body flex justify-evenly items-center text-center">
                <h2 className="card-title">New Campaign</h2>
                <div className="card-actions justify-center">
                  <button className="btn btn-primary gap-2">
                    <Plus className="w-5 h-5" />
                    New Campaign
                  </button>
                </div>
              </div>
            </div>
            {campaigns.map((campaign) => (
              <CampaignCard
                key={campaign._id}
                campaign={campaign}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
                onClick={handleCampaignClick}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <CampaignModal
        isOpen={showCampaignModal}
        onClose={() => setShowCampaignModal(false)}
        onSave={handleSaveCampaign}
        campaign={selectedCampaign}
        mode={modalMode}
      />

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Campaign"
        message={`Are you sure you want to delete "${selectedCampaign?.title}"? This will also delete all sessions and NPCs. This action cannot be undone.`}
        confirmText="Delete Campaign"
        confirmColor="error"
        loading={deleteLoading}
      />
    </div>
  )
}

export default CampaignsPage
