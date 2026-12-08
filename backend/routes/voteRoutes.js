import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
  addVote,
  removeVote,
  getVoteDetails,
} from "../controllers/voteController.js";

const router = express.Router();

// Add +1 support
router.post("/:complaintId", protect, addVote);

// Remove support
router.delete("/:complaintId", protect, removeVote);

// Get support count and user's support status
router.get("/:complaintId", protect, getVoteDetails);

export default router;
