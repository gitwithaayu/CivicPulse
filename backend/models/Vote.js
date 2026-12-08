import mongoose from "mongoose";

const voteSchema = new mongoose.Schema(
  {
    complaint: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Complaint",
      required: true,
    },

    citizen: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

// A citizen can support a complaint only once
voteSchema.index({ complaint: 1, citizen: 1 }, { unique: true });

const Vote = mongoose.model("Vote", voteSchema);

export default Vote;
