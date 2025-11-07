import React, { useEffect } from "react"
import { X } from "lucide-react"
import { Session } from "../types"
import { useForm } from "react-hook-form"

interface SessionModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (session: Partial<Session>) => Promise<void>
  session?: Session | null
  mode: "create" | "edit"
  currentOracleRolls?: string[]
}

interface SessionForm {
  date: string
  summary: string
  content: string
  tags: string
}

const SessionModal: React.FC<SessionModalProps> = ({
  isOpen,
  onClose,
  onSave,
  session,
  mode,
  currentOracleRolls = [],
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<SessionForm>({
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      summary: "",
      content: "",
      tags: "",
    },
  })

  const content = watch("content")
  const summary = watch("summary")

  useEffect(() => {
    if (session && mode === "edit") {
      reset({
        date: new Date(session.updatedAt).toISOString().split("T")[0],
        summary: session.summary,
        content: session.content,
        tags: session.tags?.join(", ") || "",
      })
    } else {
      reset({
        date: new Date().toISOString().split("T")[0],
        summary: "",
        content: "",
        tags: "",
      })
    }
  }, [session, mode, isOpen, reset])

  const onSubmit = async (data: SessionForm) => {
    try {
      await onSave({
        date: data.date,
        summary: data.summary.trim(),
        content: data.content.trim(),
        oracleRolls: mode === "create" ? currentOracleRolls : session?.oracleRolls ?? [],
        tags: data.tags
          .split(",")
          .map((t) => t.trim())
          .filter((t) => t.length > 0),
      })
      onClose()
    } catch (error) {
      console.error("Save session error:", error)
    }
  }

  if (!isOpen) return null

  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-4xl max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-2xl">
            {mode === "create" ? "New Session" : "Edit Session"}
          </h3>
          <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Date and Location */}
          <div className="grid grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Date</span>
              </label>
              <input type="date" className="input input-bordered" {...register("date")} />
            </div>
          </div>

          {/* Summary */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Summary *</span>
            </label>
            <input
              type="text"
              className={`input input-bordered ${errors.summary ? "input-error" : ""}`}
              placeholder="Brief summary of what happened..."
              {...register("summary", {
                required: "Summary is required",
                minLength: {
                  value: 10,
                  message: "Summary must be at least 10 characters",
                },
                maxLength: {
                  value: 500,
                  message: "Summary cannot exceed 500 characters",
                },
              })}
            />
            <label className="label">
              <span className="label-text-alt">{summary?.length || 0}/500</span>
              {errors.summary && (
                <span className="label-text-alt text-error">{errors.summary.message}</span>
              )}
            </label>
          </div>

          {/* Content */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Full Entry *</span>
            </label>
            <textarea
              className={`textarea textarea-bordered h-64 resize-none ${
                errors.content ? "textarea-error" : ""
              }`}
              placeholder="Write your session narrative here... What happened? What did you discover?"
              {...register("content", {
                required: "Content is required",
                minLength: {
                  value: 20,
                  message: "Content must be at least 20 characters",
                },
                maxLength: {
                  value: 10000,
                  message: "Content cannot exceed 10000 characters",
                },
              })}
            />
            <label className="label">
              <span className="label-text-alt">{content?.length || 0}/10000</span>
              {errors.content && (
                <span className="label-text-alt text-error">{errors.content.message}</span>
              )}
            </label>
          </div>

          {/* Tags */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Tags (comma-separated)</span>
            </label>
            <input
              type="text"
              className="input input-bordered"
              placeholder="combat, exploration, social, quest-start"
              {...register("tags")}
            />
            <label className="label">
              <span className="label-text-alt">Separate tags with commas</span>
            </label>
          </div>

          {/* Oracle Rolls Display */}
          {currentOracleRolls.length > 0 && mode === "create" && (
            <div className="alert alert-info">
              <div className="w-full">
                <div className="font-bold mb-2">Oracle Rolls This Session</div>
                <div className="space-y-1">
                  {currentOracleRolls.map((roll, idx) => (
                    <div key={idx} className="text-sm opacity-90">
                      • {roll}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="modal-action">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="btn btn-primary">
              {isSubmitting ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : mode === "create" ? (
                "Create Session"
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

export default SessionModal
