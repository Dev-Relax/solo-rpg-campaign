import mongoose, { Schema } from "mongoose"

export interface INpc {
  campaignId: mongoose.Types.ObjectId
  name: string
  role: string
  description: string
  notes?: string
  firstMet?: string
  relationship?: string
  isAlive: boolean
  createdAt: Date
  updatedAt: Date
}

const NPCSchema = new Schema<INpc>(
  {
    campaignId: {
      type: Schema.Types.ObjectId,
      ref: "campaign",
      required: [true, "Campaign Id is required"],
      index: true,
    },
    name: {
      type: String,
      required: [true, "NPC name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    role: {
      type: String,
      required: [true, "NPC role is required"],
      trim: true,
      maxlength: [100, "Role cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [10, "Description must be at least 10 characters"],
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [2000, "Notes cannot exceed 2000 characters"],
    },
    firstMet: {
      type: String,
      trim: true,
      maxlength: [200, "First met location cannot exceed 200 characters"],
    },
    relationship: {
      type: String,
      enum: ["hostile", "unfriendly", "neutral", "friendly", "ally"],
      default: "neutral",
      lowercase: true,
    },
    isAlive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

NPCSchema.index({ campaignId: 1, name: 1 })

const Npc = mongoose.model<INpc>("Npc", NPCSchema)

export default Npc
