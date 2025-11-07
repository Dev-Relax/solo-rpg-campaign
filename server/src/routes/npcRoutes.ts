import express from "express"
import { authenticate } from "../middleware/auth"
import { createNpc, deleteNpc, getNpc, getNpcs, updateNpc } from "../controllers/npcController"

const router = express.Router({ mergeParams: true })

// All routes require authentication
router.use(authenticate)

// NPC routes nested under campaigns
// These will be mounted at /api/campaigns/:campaignId/npcs
router
  .route("/")
  .get(getNpcs) // GET /api/campaigns/:campaignId/npcs
  .post(createNpc) // POST /api/campaigns/:campaignId/npcs

// Individual NPC routes
// These will be mounted at /api/npcs/:id
export const npcRouter = express.Router({ mergeParams: true })

npcRouter.use(authenticate)

npcRouter
  .route("/:id")
  .get(getNpc) // GET /api/npcs/:id
  .put(updateNpc) // PUT /api/npcs/:id
  .delete(deleteNpc) // DELETE /api/npcs/:id

export default router
