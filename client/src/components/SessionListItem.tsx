import React from "react"
import { ChevronRight } from "lucide-react"
import { Session } from "../types"

interface SessionListItemProps {
  session: Session
  isSelected: boolean
  onClick: () => void
}

const SessionListItem: React.FC<SessionListItemProps> = ({ session, isSelected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`p-3 rounded-lg cursor-pointer transition-all ${
        isSelected
          ? "bg-primary/20 border-l-4 border-primary shadow-lg"
          : "bg-base-200 hover:bg-base-300 border-l-4 border-transparent"
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Session Number Badge */}
        <div className={`badge ${isSelected ? "badge-primary" : "badge-ghost"} badge-lg`}>
          #{session.sessionNumber}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate mb-1">{session.summary}</p>
        </div>

        <ChevronRight
          className={`w-4 h-4 shrink-0 transition-colors ${
            isSelected ? "text-primary" : "text-base-content/40"
          }`}
        />
      </div>
    </div>
  )
}

export default SessionListItem
