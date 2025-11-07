import Campaign from "../models/Campaign"
import { Response } from "express"
import { AuthRequest } from "../types/auth"
import Session from "../models/Session"
import Npc from "../models/Npc"

/**
 * Get all campaigns for logged in user
 * @param {AuthRequest} req - Express request with user data
 * @param {Reponse} res - Express response
 */
export const getCampaigns = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const campaigns = await Campaign.find({ userId: req.user?.id })
      .populate("sessionCount")
      .populate("npcCount")
      .sort({ updatedAt: -1 })

    res.status(200).json({
      success: true,
      count: campaigns.length,
      campaigns,
    })
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "Error fetching campaigns",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    })
  }
}

/**
 * Get a single campaign
 * @route GET /api/campaigns/:id
 * @param {AuthRequest} req - Express request with user data
 * @param {Reponse} res - Express response
 */
export const getCampaign = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const campaign = await Campaign.findById(req.params.id)
      .populate("sessionCount")
      .populate("npcCount")

    if (!campaign) {
      res.status(404).json({
        success: false,
        message: "Campaign not found",
      })
      return
    }

    //Check ownership
    if (campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        success: false,
        message: "Not authorized to access this campaign",
      })
      return
    }

    res.status(200).json({
      succes: true,
      campaign,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error fetching campaign",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    })
  }
}

/**
 * Create a new campaign
 * @param {AuthRequest} req - Express request with user data
 * @param {Reponse} res - Express response
 */
export const createCampaign = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description } = req.body

    if (!title) {
      res.status(400).json({
        success: false,
        message: "Please provide a title",
      })
      return
    }

    const campaign = await Campaign.create({
      userId: req.user?.id,
      title,
      description,
    })

    res.status(201).json({
      succes: true,
      message: "Campaign created successfully",
      campaign,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error creating campaign",
      error: process.env.NODE_EN === "development" ? error.message : undefined,
    })
  }
}

/**
 * Update a single campaign
 * @param {AuthRequest} req - Express request with user data
 * @param {Reponse} res - Express response
 */
export const updateCampaign = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description } = req.body

    let campaign = await Campaign.findById(req.params.id)

    if (!campaign) {
      res.status(404).json({
        success: false,
        message: "Campaign not found",
      })
      return
    }

    if (campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        sucess: false,
        message: "Not authorized to update this campaign",
      })
      return
    }

    campaign = await Campaign.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true, runValidators: true }
    )

    res.status(200).json({
      success: true,
      message: "Campaign updated successfully",
      campaign,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error creating campaign",
      error: process.env.NODE_EN === "development" ? error.message : undefined,
    })
  }
}

/**
 * Delete a campaign
 * @param {AuthRequest} req - Express request with user data
 * @param {Reponse} res - Express response
 */
export const deleteCampaign = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const campaign = await Campaign.findById(req.params.id)

    if (!campaign) {
      res.status(404).json({
        success: false,
        message: "Campaign not found",
      })
      return
    }

    console.log(campaign.userId)
    console.log(req.user?.id)

    if (campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        success: false,
        message: "Not authorized to delete this campaign",
      })
      return
    }

    await Session.deleteMany({ campaignId: req.params.id })
    await Npc.deleteMany({ campaignId: req.params.id })
    await Campaign.findByIdAndDelete(req.params.id)

    // TODO: Also delete related sessions, NPCs, etc.

    res.status(200).json({
      success: true,
      message: "Campaign deleted successfully",
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error creating campaign",
      error: process.env.NODE_EN === "development" ? error.message : undefined,
    })
  }
}
