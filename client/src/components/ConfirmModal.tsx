import React from "react"
import { AlertTriangle } from "lucide-react"

interface ConfirmModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmText?: string
  confirmColor?: "error" | "warning" | "primary"
  loading?: boolean
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  confirmColor = "error",
  loading = false,
}) => {
  if (!isOpen) return null

  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        <div className="flex items-start gap-4 mb-4">
          <div className="p-3 bg-error/20 rounded-lg">
            <AlertTriangle className="w-6 h-6 text-error" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-xl mb-2">{title}</h3>
            <p className="text-base-content/70">{message}</p>
          </div>
        </div>

        <div className="modal-action">
          <button onClick={onClose} disabled={loading} className="btn btn-ghost">
            Cancel
          </button>
          <button onClick={onConfirm} disabled={loading} className={`btn btn-${confirmColor}`}>
            {loading ? <span className="loading loading-spinner loading-sm"></span> : confirmText}
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  )
}

export default ConfirmModal
