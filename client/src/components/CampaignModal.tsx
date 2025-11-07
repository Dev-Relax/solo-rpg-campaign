import React, { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Campaign } from "../types"

interface CampaignModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (campaign: { title: string; description?: string }) => Promise<void>
  campaign?: Campaign | null
  mode: "create" | "edit"
}

const CampaignModal: React.FC<CampaignModalProps> = ({
  isOpen,
  onClose,
  onSave,
  campaign,
  mode,
}) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (campaign && mode === "edit") {
      setTitle(campaign.title)
      setDescription(campaign.description || "")
    } else {
      setTitle("")
      setDescription("")
    }
    setError("")
  }, [campaign, mode, isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    if (!title.trim()) {
      setError("Title is required")
      setLoading(false)
      return
    }

    try {
      await onSave({
        title: title.trim(),
        description: description.trim() || undefined,
      })
      onClose()
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message || "Failed to save campaign")
      }
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-2xl">
            {mode === "create" ? "Create New Campaign" : "Edit Campaign"}
          </h3>
          <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="alert alert-error">
              <span>{error}</span>
            </div>
          )}

          {/* Campaign Title */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Campaign Title *</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              maxLength={100}
              placeholder="The Forgotten Realms"
              className="input input-bordered"
            />
            <label className="label">
              <span className="label-text-alt text-base-content/50">{title.length}/100</span>
            </label>
          </div>

          {/* Description */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Description (Optional)</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={500}
              rows={4}
              placeholder="A brief description of your campaign..."
              className="textarea textarea-bordered resize-none"
            />
            <label className="label">
              <span className="label-text-alt text-base-content/50">{description.length}/500</span>
            </label>
          </div>

          {/* Actions */}
          <div className="modal-action">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : mode === "create" ? (
                "Create Campaign"
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  )
}

export default CampaignModal
