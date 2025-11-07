import React from "react"

interface LoadingSpinnerProps {
  size?: "xs" | "sm" | "md" | "lg"
  text?: string
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = "md", text }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <span className={`loading loading-spinner loading-${size} text-primary`}></span>
      {text && <p className="text-base-content/70 text-sm">{text}</p>}
    </div>
  )
}

export default LoadingSpinner
