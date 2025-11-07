import React from "react"
import { BookOpen, Calendar, Users, Trash2, Edit3, ChevronRight } from "lucide-react"
import { Campaign } from "../types"

interface CampaignCardProps {
  campaign: Campaign
  onEdit: (campaign: Campaign) => void
  onDelete: (campaign: Campaign) => void
  onClick: (campaign: Campaign) => void
}

const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, onEdit, onDelete, onClick }) => {
  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation()
    onEdit(campaign)
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete(campaign)
  }

  return (
    <div
      onClick={() => onClick(campaign)}
      className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all cursor-pointer border border-base-300 hover:border-primary"
    >
      <div className="card-body">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="avatar avatar-placeholder">
              <div className="bg-primary text-primary-content rounded-lg w-12">
                <BookOpen className="w-6 h-6" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="card-title text-lg truncate">{campaign.title}</h3>
              <p className="text-sm text-base-content/70">{campaign.system}</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-base-content/50 shrink-0" />
        </div>

        {/* Description */}
        {campaign.description && (
          <p className="text-sm text-base-content/70 line-clamp-2 mb-3">{campaign.description}</p>
        )}

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4">
          <div className="badge badge-ghost gap-2">
            <Calendar className="w-3 h-3" />
            {campaign.sessionCount || 0} sessions
          </div>
          <div className="badge badge-ghost gap-2">
            <Users className="w-3 h-3" />
            {campaign.npcCount || 0} NPCs
          </div>
        </div>

        {/* Footer */}
        <div className="card-actions justify-between items-center pt-4 border-t border-base-300">
          <div className="text-xs text-base-content/50">
            Updated {new Date(campaign.updatedAt).toLocaleDateString()}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleEdit}
              className="btn btn-ghost btn-sm btn-square"
              title="Edit campaign"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={handleDelete}
              className="btn btn-ghost btn-sm btn-square text-error"
              title="Delete campaign"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CampaignCard
