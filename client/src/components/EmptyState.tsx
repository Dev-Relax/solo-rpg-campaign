import React from "react"
import { LucideIcon } from "lucide-react"

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: {
    label: string
    onClick: () => void
  }
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6">
      <div className="p-6 bg-base-300/50 rounded-full mb-6">
        <Icon className="w-16 h-16 text-base-content/30" />
      </div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-base-content/70 text-center max-w-md mb-6">{description}</p>
      {action && (
        <button onClick={action.onClick} className="btn btn-primary">
          {action.label}
        </button>
      )}
    </div>
  )
}

export default EmptyState
