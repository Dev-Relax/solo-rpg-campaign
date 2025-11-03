import express from "express"
import { authenticate } from "../middleware/auth"
import {
  createCampaign,
  deleteCampaign,
  getCampaign,
  updateCampaign,
} from "../controllers/campaignController"
import sessionRoutes from "./sessionRoutes"
import npcRoutes from "./npcRoutes"

const router = express.Router()

router.get("/", authenticate, getCampaign)
router.post("/", authenticate, createCampaign)

router.get("/:id", authenticate, getCampaign)
router.put("/:id", authenticate, updateCampaign)
router.delete("/:id", authenticate, deleteCampaign)

router.use("/:campaignId/sessions", sessionRoutes)
router.use("/:campaignId/npcs", npcRoutes)

export { router as campaignRouter }
