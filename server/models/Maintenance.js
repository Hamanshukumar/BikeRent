import mongoose from "mongoose";

const maintenanceSchema = new mongoose.Schema({
  bike: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bike",
    required: true,
  },
  scheduledDate: {
    type: Date,
    required: [true, "Scheduled date is required"],
  },
  completedDate: {
    type: Date,
  },
  description: {
    type: String,
    required: [true, "Description is required"],
  },
  type: {
    type: String,
    enum: ["Routine", "Repair", "Inspection", "Emergency"],
    default: "Routine",
  },
  cost: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ["Scheduled", "In Progress", "Completed", "Cancelled"],
    default: "Scheduled",
  },
  notes: {
    type: String,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Maintenance", maintenanceSchema);
