import React, { useEffect } from "react"
import { X } from "lucide-react"
import { NPC, NPCInput } from "../types"
import { useForm } from "react-hook-form"

interface NPCModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (npc: NPCInput) => Promise<void>
  npc?: NPC | null
  mode: "create" | "edit"
}

interface NPCForm {
  name: string
  role: string
  description: string
  notes: string
  firstMet: string
  relationship: "hostile" | "unfriendly" | "neutral" | "friendly" | "ally"
  isAlive: boolean
}

const NPCModal: React.FC<NPCModalProps> = ({ isOpen, onClose, onSave, npc, mode }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<NPCForm>({
    defaultValues: {
      name: "",
      role: "",
      description: "",
      notes: "",
      firstMet: "",
      relationship: "neutral",
      isAlive: true,
    },
  })

  const description = watch("description")
  const notes = watch("notes")

  useEffect(() => {
    if (npc && mode === "edit") {
      reset({
        name: npc.name,
        role: npc.role,
        description: npc.description,
        notes: npc.notes || "",
        firstMet: npc.firstMet || "",
        relationship: npc.relationship || "neutral",
        isAlive: npc.isAlive,
      })
    } else {
      reset({
        name: "",
        role: "",
        description: "",
        notes: "",
        firstMet: "",
        relationship: "neutral",
        isAlive: true,
      })
    }
  }, [npc, mode, isOpen, reset])

  const onSubmit = async (data: NPCForm) => {
    try {
      await onSave({
        name: data.name.trim(),
        role: data.role.trim(),
        description: data.description.trim(),
        notes: data.notes.trim() || undefined,
        firstMet: data.firstMet.trim() || undefined,
        relationship: data.relationship,
        isAlive: data.isAlive,
      })
      onClose()
    } catch (error) {
      console.error("Save NPC error:", error)
    }
  }

  if (!isOpen) return null

  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-2xl">{mode === "create" ? "New NPC" : "Edit NPC"}</h3>
          <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name and Role */}
          <div className="grid grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Name *</span>
              </label>
              <input
                type="text"
                className={`input input-bordered ${errors.name ? "input-error" : ""}`}
                placeholder="Elara Moonwhisper"
                {...register("name", {
                  required: "Name is required",
                  maxLength: {
                    value: 100,
                    message: "Name cannot exceed 100 characters",
                  },
                })}
              />
              {errors.name && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.name.message}</span>
                </label>
              )}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Role *</span>
              </label>
              <input
                type="text"
                className={`input input-bordered ${errors.role ? "input-error" : ""}`}
                placeholder="Mysterious Oracle"
                {...register("role", {
                  required: "Role is required",
                  maxLength: {
                    value: 100,
                    message: "Role cannot exceed 100 characters",
                  },
                })}
              />
              {errors.role && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.role.message}</span>
                </label>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Description *</span>
            </label>
            <textarea
              className={`textarea textarea-bordered h-24 resize-none ${
                errors.description ? "textarea-error" : ""
              }`}
              placeholder="A tall elven woman with silver hair and piercing violet eyes..."
              {...register("description", {
                required: "Description is required",
                maxLength: {
                  value: 1000,
                  message: "Description cannot exceed 1000 characters",
                },
              })}
            />
            <label className="label">
              <span className="label-text-alt">{description?.length || 0}/1000</span>
              {errors.description && (
                <span className="label-text-alt text-error">{errors.description.message}</span>
              )}
            </label>
          </div>

          {/* Notes */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Notes (Optional)</span>
            </label>
            <textarea
              className="textarea textarea-bordered h-24 resize-none"
              placeholder="Private notes about this NPC..."
              {...register("notes", {
                maxLength: {
                  value: 2000,
                  message: "Notes cannot exceed 2000 characters",
                },
              })}
            />
            <label className="label">
              <span className="label-text-alt">{notes?.length || 0}/2000</span>
            </label>
          </div>

          {/* First Met and Relationship */}
          <div className="grid grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">First Met (Optional)</span>
              </label>
              <input
                type="text"
                className="input input-bordered"
                placeholder="Tavern in Waterdeep"
                {...register("firstMet", {
                  maxLength: {
                    value: 200,
                    message: "Location cannot exceed 200 characters",
                  },
                })}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Relationship</span>
              </label>
              <select className="select select-bordered" {...register("relationship")}>
                <option value="hostile">Hostile</option>
                <option value="unfriendly">Unfriendly</option>
                <option value="neutral">Neutral</option>
                <option value="friendly">Friendly</option>
                <option value="ally">Ally</option>
              </select>
            </div>
          </div>

          {/* Is Alive */}
          <div className="form-control">
            <label className="label cursor-pointer justify-start gap-3">
              <input
                type="checkbox"
                className="checkbox checkbox-primary"
                {...register("isAlive")}
              />
              <span className="label-text font-medium">NPC is alive</span>
            </label>
          </div>

          {/* Actions */}
          <div className="modal-action">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="btn btn-secondary">
              {isSubmitting ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : mode === "create" ? (
                "Create NPC"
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

export default NPCModal
