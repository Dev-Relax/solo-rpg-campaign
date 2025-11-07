import React, { useState } from "react"
import { Users, ChevronDown, ChevronUp, Edit3, Trash2 } from "lucide-react"
import { NPC } from "../types"

interface NPCCardProps {
  npc: NPC
  onEdit: () => void
  onDelete: () => void
}

const NPCCard: React.FC<NPCCardProps> = ({ npc, onEdit, onDelete }) => {
  const [expanded, setExpanded] = useState(false)

  const relationshipColors = {
    hostile: "badge-error",
    unfriendly: "badge-warning",
    neutral: "badge-ghost",
    friendly: "badge-success",
    ally: "badge-info",
  }

  return (
    <div className="card bg-base-200 shadow-lg hover:shadow-xl transition-all">
      <div className="card-body p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Users className="w-4 h-4 text-secondary shrink-0" />
            <h4 className="font-bold truncate">{npc.name}</h4>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="btn btn-ghost btn-xs btn-circle"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-2">
          <div className={`badge badge-sm ${relationshipColors[npc.relationship || "neutral"]}`}>
            {npc.relationship || "neutral"}
          </div>
          <div className="badge badge-sm badge-outline">{npc.role}</div>
          {!npc.isAlive && <div className="badge badge-sm">Deceased</div>}
        </div>

        {/* Description */}
        <p className="text-sm text-base-content/70 line-clamp-2">{npc.description}</p>

        {/* Expanded Content */}
        {expanded && (
          <div className="mt-3 space-y-3 pt-3 border-t border-base-300">
            {npc.firstMet && (
              <div>
                <span className="text-xs text-base-content/50 font-semibold">First met:</span>
                <p className="text-sm">{npc.firstMet}</p>
              </div>
            )}

            {npc.notes && (
              <div className="p-3 bg-base-100 rounded-lg">
                <span className="text-xs text-base-content/50 font-semibold block mb-1">
                  Notes:
                </span>
                <p className="text-sm whitespace-pre-wrap">{npc.notes}</p>
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <button onClick={onEdit} className="btn btn-sm btn-ghost flex-1 gap-2">
                <Edit3 className="w-3 h-3" />
                Edit
              </button>
              <button onClick={onDelete} className="btn btn-sm btn-ghost flex-1 gap-2 text-error">
                <Trash2 className="w-3 h-3" />
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default NPCCard
