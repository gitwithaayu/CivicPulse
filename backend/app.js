import authRoutes from "./routes/authRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import voteRoutes from "./routes/voteRoutes.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/votes", voteRoutes);
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({
    message: "CivicPulse API is running",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
  });
});

export default app;
