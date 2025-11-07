import { Response } from "express"
import { AuthRequest } from "../types/auth"
import Campaign from "../models/Campaign"
import Npc from "../models/Npc"

// route : get /api/campaigns/:campaignId/npcs

export const getNpcs = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const npcs = await Npc.find({ campaignId }).sort({ name: 1 })

    res.status(200).json({
      success: true,
      message: "Npcs fetched successfully",
      npcs,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching NPCs",
      error: process.env.NODE_ENV === "development" ? (error as Error).message : undefined,
    })
  }
}

export const getNpc = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const npc = await Npc.findById(req.params.id)
    if (!npc) {
      res.status(404).json({
        success: false,
        message: "Npc not found",
      })
      return
    }

    const campaign = await Campaign.findById(npc.campaignId)
    if (!campaign || campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        success: false,
        message: "Not authorized to access this NPC",
      })
      return
    }

    res.status(200).json({
      success: true,
      message: "Npc fetched successfully",
      npc,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching NPC",
      error: process.env.NODE_ENV === "development" ? (error as Error).message : undefined,
    })
  }
}

export const updateNpc = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, role, description, notes, firstMet, relationship, isAlive } = req.body

    let npc = await Npc.findById(req.params.id)
    if (!npc) {
      res.status(404).json({
        success: false,
        message: "Npc not found",
      })
      return
    }

    const campaign = await Campaign.findById(npc.campaignId)
    if (!campaign || campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        success: false,
        message: "Not authorized to access this NPC",
      })
      return
    }

    npc = await Npc.findByIdAndUpdate(
      req.params.id,
      { name, role, description, notes, firstMet, relationship, isAlive },
      { new: true, runValidators: true }
    )

    res.status(200).json({
      success: true,
      message: "Npc updated successfully",
      npc,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating NPC",
      error: process.env.NODE_ENV === "development" ? (error as Error).message : undefined,
    })
  }
}

export const createNpc = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { campaignId } = req.params
    const { name, role, description, notes, firstMet, relationship, isAlive } = req.body

    const campaign = await Campaign.findById(campaignId)
    if (!campaign || campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        success: false,
        message: "Not authorized to access this NPC",
      })
      return
    }

    if (!name || !role || !description) {
      res.status(400).json({
        success: false,
        message: "Please provide name, role, and description",
      })
      return
    }

    const npc = await Npc.create({
      campaignId,
      name,
      role,
      description,
      notes,
      firstMet,
      relationship: relationship || "neutral",
      isAlive: isAlive !== undefined ? isAlive : true,
    })

    res.status(201).json({
      success: true,
      message: "Npc created successfully",
      npc,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating NPC",
      error: process.env.NODE_ENV === "development" ? (error as Error).message : undefined,
    })
  }
}

export const deleteNpc = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const npc = await Npc.findById(req.params.id)
    if (!npc) {
      res.status(404).json({
        success: false,
        message: "Npc not found",
      })
      return
    }

    const campaign = await Campaign.findById(npc.campaignId)
    if (!campaign || campaign.userId.toString() !== req.user?.id.toString()) {
      res.status(403).json({
        success: false,
        message: "Not authorized to delete this NPC",
      })
      return
    }

    await Npc.findByIdAndDelete(req.params.id)

    res.status(200).json({
      success: true,
      message: "Npc deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting NPC",
      error: process.env.NODE_ENV === "development" ? (error as Error).message : undefined,
    })
  }
}
