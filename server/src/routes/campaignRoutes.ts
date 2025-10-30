import express from "express"
import { authenticate } from "../middleware/auth"
import {
  createCampaign,
  deleteCampaign,
  getCampaign,
  updateCampaign,
} from "../controllers/campaignController"

const router = express.Router()

router.get("/", authenticate, getCampaign)
router.post("/", authenticate, createCampaign)

router.get("/:id", authenticate, getCampaign)
router.put("/:id", authenticate, updateCampaign)
router.delete("/:id", authenticate, deleteCampaign)

export { router as campaignRouter }
