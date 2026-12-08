import Vote from "../models/Vote.js";
import Complaint from "../models/Complaint.js";

// ADD SUPPORT (+1)
export const addVote = async (req, res) => {
  try {
    const { complaintId } = req.params;

    const complaint = await Complaint.findById(complaintId);

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    // Check whether this citizen has already supported it
    const existingVote = await Vote.findOne({
      complaint: complaintId,
      citizen: req.userId,
    });

    if (existingVote) {
      return res.status(409).json({
        message: "You have already supported this complaint",
      });
    }

    await Vote.create({
      complaint: complaintId,
      citizen: req.userId,
    });

    const supportCount = await Vote.countDocuments({
      complaint: complaintId,
    });

    return res.status(201).json({
      message: "Support added successfully",
      supportCount,
    });
  } catch (error) {
    // Handles duplicate requests reaching the database together
    if (error.code === 11000) {
      return res.status(409).json({
        message: "You have already supported this complaint",
      });
    }

    console.error("Add vote error:", error);

    return res.status(500).json({
      message: "Failed to add support",
    });
  }
};

// REMOVE SUPPORT
export const removeVote = async (req, res) => {
  try {
    const { complaintId } = req.params;

    const deletedVote = await Vote.findOneAndDelete({
      complaint: complaintId,
      citizen: req.userId,
    });

    if (!deletedVote) {
      return res.status(404).json({
        message: "You have not supported this complaint",
      });
    }

    const supportCount = await Vote.countDocuments({
      complaint: complaintId,
    });

    return res.status(200).json({
      message: "Support removed successfully",
      supportCount,
    });
  } catch (error) {
    console.error("Remove vote error:", error);

    return res.status(500).json({
      message: "Failed to remove support",
    });
  }
};

// GET SUPPORT DETAILS FOR A COMPLAINT
export const getVoteDetails = async (req, res) => {
  try {
    const { complaintId } = req.params;

    const complaint = await Complaint.findById(complaintId);

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    const supportCount = await Vote.countDocuments({
      complaint: complaintId,
    });

    const hasSupported = await Vote.exists({
      complaint: complaintId,
      citizen: req.userId,
    });

    return res.status(200).json({
      supportCount,
      hasSupported: Boolean(hasSupported),
    });
  } catch (error) {
    console.error("Get vote details error:", error);

    return res.status(500).json({
      message: "Failed to fetch support details",
    });
  }
};

