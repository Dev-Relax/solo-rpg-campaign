import mongoose, { Document, Schema } from "mongoose"

export interface ICampaign extends Document {
  userId: mongoose.Types.ObjectId
  title: string
  description?: string
  createdAt: Date
  updatedAt: Date
}

const CampaignSchema = new Schema<ICampaign>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
      index: true,
    },
    title: {
      type: String,
      required: [true, "Campaign title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
)

// Virtual for session count (will be populated later)
CampaignSchema.virtual("sessionCount", {
  ref: "Session",
  localField: "_id",
  foreignField: "campaignId",
  count: true,
})

// Virtual for NPC count (will be populated later)
CampaignSchema.virtual("npcCount", {
  ref: "Npc",
  localField: "_id",
  foreignField: "campaignId",
  count: true,
})

const Campaign = mongoose.model<ICampaign>("Campaign", CampaignSchema)

export default Campaign
