import mongoose from "mongoose";

const damageReportSchema = new mongoose.Schema({
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Booking",
    required: true,
  },
  bike: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bike",
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  description: {
    type: String,
    required: [true, "Description is required"],
  },
  imageUrl: {
    type: String,
  },
  severity: {
    type: String,
    enum: ["Minor", "Moderate", "Severe"],
    default: "Minor",
  },
  status: {
    type: String,
    enum: ["Pending", "Under Review", "Resolved", "Dismissed"],
    default: "Pending",
  },
  additionalCharges: {
    type: Number,
    default: 0,
  },
  adminNotes: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  resolvedAt: {
    type: Date,
  },
});

export default mongoose.model("DamageReport", damageReportSchema);
