import express from "express"
import {
  createSession,
  deleteSession,
  getSession,
  getSessions,
  updateSession,
} from "../controllers/sessionController"
import { authenticate } from "../middleware/auth"

const router = express.Router({ mergeParams: true })

// All routes require authentication
router.use(authenticate)

// Session routes nested under campaigns
// These will be mounted at /api/campaigns/:campaignId/sessions
router
  .route("/")
  .get(getSessions) // GET /api/campaigns/:campaignId/sessions
  .post(createSession) // POST /api/campaigns/:campaignId/sessions

// Individual session routes
// These will be mounted at /api/sessions/:id
export const sessionRouter = express.Router({ mergeParams: true })

sessionRouter.use(authenticate)

sessionRouter
  .route("/:id")
  .get(getSession) // GET /api/sessions/:id
  .put(updateSession) // PUT /api/sessions/:id
  .delete(deleteSession) // DELETE /api/sessions/:id

export default router
