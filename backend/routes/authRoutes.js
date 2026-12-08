import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { signup, login } from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", protect, (req, res) => {
  res.json({
    message: "You are authenticated",
    userId: req.userId,
  });
});

export default router;
