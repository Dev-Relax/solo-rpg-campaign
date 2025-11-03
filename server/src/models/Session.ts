import mongoose, { Document, Schema } from "mongoose"

export interface ISession extends Document {
  campaignId: mongoose.Types.ObjectId
  sessionNumber: number
  date: Date
  location: string
  summary: string
  content: string
  oracleRolls: string[]
  tags?: string[]
  createdAt: Date
  updatedAt: Date
}

const SessionSchema = new Schema<ISession>(
  {
    campaignId: {
      type: Schema.Types.ObjectId,
      ref: "Campaign",
      required: [true, "Campaign ID is required"],
      index: true,
    },
    sessionNumber: {
      type: Number,
      required: [true, "Session number is required"],
      min: [1, "Session number must be at least 1"],
    },
    summary: {
      type: String,
      trim: true,
      required: [true, "Session summary is required"],
      minlength: [10, "Summary must be at least 10 characters"],
      maxlength: [500, "Summary cannot exceed 500 characters"],
    },
    content: {
      type: String,
      trim: true,
      required: [true, "Session content is required"],
      minlength: [20, "Content must be at least 20 characters"],
      maxlength: [10000, "Content cannot exceed 10000 characters"],
    },
    oracleRolls: {
      type: [String],
      default: [],
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
)

SessionSchema.index({ campaignId: 1, sessionNumber: 1 }, { unique: true })

SessionSchema.pre("save", async function (next) {
  if (!this.isNew) {
    return next()
  }

  try {
    const lastSession = await mongoose
      .model("Session")
      .findOne({ campaignId: this.campaignId })
      .sort({ sessionNumber: -1 })
      .select("sessionNumber")

    this.sessionNumber = lastSession ? lastSession.sessionNumber + 1 : 1

    next()
  } catch (err: any) {
    next(err)
  }
})

const Session = mongoose.model<ISession>("Session", SessionSchema)

export default Session
