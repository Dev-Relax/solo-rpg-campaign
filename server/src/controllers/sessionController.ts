import Campaign from "../models/Campaign"
import Session from "../models/Session"
import { AuthRequest } from "../types/auth"
import { Response } from "express"

export const getSessions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { campaignId } = req.params
    const campaign = await Campaign.findById(campaignId)

    if (!campaign) {
      res.status(404).json({
        success: false,
        message: "Campaign not found",
      })
      return
    }

    if (campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        success: false,
        message: "Not authorized to access this campaign",
      })
      return
    }

    const sessions = await Session.find({ campaignId }).sort({ sessionNumber: 1 })

    res.status(200).json({
      success: true,
      count: sessions.length,
      sessions,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error fetching sessions",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    })
  }
}

export const getSession = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const session = await Session.findById(req.params.id)

    if (!session) {
      res.status(404).json({
        success: false,
        message: "Session not found",
      })
      return
    }

    const campaign = await Campaign.findById(session.campaignId)

    if (!campaign || campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        success: false,
        message: "Not authorized to access this session",
      })
      return
    }

    res.status(200).json({
      success: true,
      session,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error fetching session",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    })
  }
}

export const createSession = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { campaignId } = req.params
    const { date, summary, content, oracleRolls, tags } = req.body

    const campaign = await Campaign.findById(campaignId)

    if (!campaign) {
      res.status(404).json({
        success: false,
        message: "Campaign not found",
      })
      return
    }

    if (campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        success: false,
        message: "Not authorized to add sessions to this campaign",
      })
      return
    }

    // Find the highest session number for this campaign
    const lastSession = await Session.findOne({ campaignId })
      .sort({ sessionNumber: -1 })
      .select('sessionNumber')

    const sessionNumber = lastSession ? lastSession.sessionNumber + 1 : 1

    const session = await Session.create({
      campaignId,
      sessionNumber,
      date: date || new Date(),
      summary,
      content,
      oracleRolls: oracleRolls || [],
      tags: tags || [],
    })

    res.status(201).json({
      succes: true,
      message: "Session created successfully",
      session,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating session",
      error: process.env.NODE_ENV === "development" ? (error as Error).message : undefined,
    })
  }
}

export const updateSession = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { date, summary, content, oracleRolls, tags } = req.body

    let session = await Session.findById(req.params.id)

    if (!session) {
      res.status(404).json({
        success: false,
        message: "Session not found",
      })
      return
    }

    const campaign = await Campaign.findById(session.campaignId)

    if (!campaign || campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        success: false,
        message: "Not authorized to update this session",
      })
      return
    }
    session = await Session.findByIdAndUpdate(
      req.params.id,
      {
        date,
        summary,
        content,
        oracleRolls,
        tags,
      },
      {
        new: true,
        reunValidators: true,
      }
    )

    res.status(200).json({
      success: true,
      message: "Session updated successfully",
      session,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating session",
      error: process.env.NODE_ENV === "development" ? (error as Error).message : undefined,
    })
  }
}

export const deleteSession = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const session = await Session.findById(req.params.id)

    if (!session) {
      res.status(404).json({
        success: false,
        message: "Session not found",
      })
      return
    }

    const campaign = await Campaign.findById(session.campaignId)

    if (!campaign || campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        success: false,
        message: "Not authorized to delete this session",
      })
      return
    }

    await Session.findByIdAndDelete(req.params.id)

    res.status(200).json({
      success: true,
      message: "Session deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting session",
      error: process.env.NODE_ENV === "development" ? (error as Error).message : undefined,
    })
  }
}
