import Complaint from "../models/Complaint.js";

// CREATE COMPLAINT
export const createComplaint = async (req, res) => {
  try {
    const {
      description,
      category,
      state,
      location,
      language,
      latitude,
      longitude,
      locationAccuracy,
      locationCapturedAt,
    } = req.body;

    // Validate required fields
    if (!description || !category || !state || !location) {
      return res.status(400).json({
        message: "Description, category, state and location are required",
      });
    }

    // Create complaint
    const complaint = await Complaint.create({
      description,
      category,
      state,
      location,
      language,
      latitude,
      longitude,
      locationAccuracy,
      locationCapturedAt,
      citizen: req.userId,
    });

    return res.status(201).json({
      message: "Complaint submitted successfully",
      complaint,
    });
  } catch (error) {
    console.error("Create complaint error:", error);

    return res.status(500).json({
      message: "Failed to create complaint",
    });
  }
};

// GET MY COMPLAINTS
export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      citizen: req.userId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    console.error("Get complaints error:", error);

    return res.status(500).json({
      message: "Failed to fetch complaints",
    });
  }
};
