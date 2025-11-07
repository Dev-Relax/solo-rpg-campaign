import express from "express"
import { authenticate } from "../middleware/auth"
import {
  createCampaign,
  deleteCampaign,
  getCampaign,
  getCampaigns,
  updateCampaign,
} from "../controllers/campaignController"
import { Request, Response, NextFunction } from "express"
import sessionRoutes from "./sessionRoutes"
import npcRoutes from "./npcRoutes"

const router = express.Router()

router.get("/", authenticate, getCampaigns)
router.post("/", authenticate, createCampaign)

router.get("/:id", authenticate, getCampaign)
router.put("/:id", authenticate, updateCampaign)
router.delete("/:id", authenticate, deleteCampaign)

// Merge session routes
router.use("/:campaignId/sessions", sessionRoutes)
router.use("/:campaignId/npcs", npcRoutes)

export { router as campaignRouter }
