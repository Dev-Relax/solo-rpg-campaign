import React, { useState } from "react"
import { Calendar, Edit3, Trash2, ChevronDown, ChevronUp, Sparkles } from "lucide-react"
import { Session } from "../types"

interface SessionDetailProps {
  session: Session
  onEdit: () => void
  onDelete: () => void
}

const SessionDetail: React.FC<SessionDetailProps> = ({ session, onEdit, onDelete }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="card bg-base-100 shadow-xl border-2 border-primary/20">
      <div className="card-body">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="card-title text-3xl mb-2">Session {session.sessionNumber}</h2>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <div className="badge badge-ghost gap-2">
                <Calendar className="w-3 h-3" />
                {new Date(session.updatedAt).toLocaleDateString()}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={onEdit} className="btn btn-ghost btn-sm btn-circle">
              <Edit3 className="w-4 h-4" />
            </button>
            <button onClick={onDelete} className="btn btn-ghost btn-sm btn-circle text-error">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="divider"></div>

        {/* Summary */}
        <div className="mb-6">
          <p className="text-base-content/90 leading-relaxed">{session.summary}</p>
        </div>

        {/* Expandable Full Entry */}
        <div className="mb-6">
          <button
            onClick={() => setExpanded(!expanded)}
            className="btn btn-outline w-full justify-between"
          >
            <span>Full Entry</span>
            {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {expanded && (
            <div className="mt-4 p-6 bg-base-200 rounded-lg">
              <div className="prose max-w-none">
                <p className="text-base-content/80 whitespace-pre-wrap leading-relaxed">
                  {session.content}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Oracle Rolls */}
        {session.oracleRolls && session.oracleRolls.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Oracle Rolls
            </h3>
            <div className="space-y-2">
              {session.oracleRolls.map((roll, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-base-200 rounded-lg"
                >
                  <span className="text-sm text-base-content/70">{roll.split(":")[0]}</span>
                  <span className="font-semibold badge badge-primary">
                    {roll.split(":")[1]?.trim()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {session.tags && session.tags.length > 0 && (
          <div>
            <h3 className="font-bold mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {session.tags.map((tag, idx) => (
                <div key={idx} className="badge badge-outline">
                  {tag}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SessionDetail
