import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

import { getAllComplaints } from "../controllers/adminController.js";

const router = express.Router();

// Only admins can view all complaints
router.get("/", protect, adminOnly, getAllComplaints);

export default router;
