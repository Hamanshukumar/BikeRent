import express from "express";
import Maintenance from "../models/Maintenance.js";
import Bike from "../models/Bike.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Apply admin middleware to all routes
router.use(protect, adminOnly);

// @route   GET /api/admin/maintenance
// @desc    Get all maintenance records
// @access  Private/Admin
router.get("/", async (req, res) => {
  try {
    const { status } = req.query;

    let query = {};
    if (status) {
      query.status = status;
    }

    const maintenanceRecords = await Maintenance.find(query)
      .populate("bike", "name brand type image")
      .populate("createdBy", "name")
      .sort({ scheduledDate: 1 });

    res.json(maintenanceRecords);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/admin/maintenance
// @desc    Schedule new maintenance
// @access  Private/Admin
router.post("/", async (req, res) => {
  try {
    const { bikeId, scheduledDate, description, type, cost, notes } = req.body;

    // Check if bike exists
    const bike = await Bike.findById(bikeId);
    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }

    // Create maintenance record
    const maintenance = await Maintenance.create({
      bike: bikeId,
      scheduledDate,
      description,
      type: type || "Routine",
      cost: cost || 0,
      notes,
      createdBy: req.user._id,
    });

    // Update bike status to Maintenance
    bike.status = "Maintenance";
    await bike.save();

    const populatedMaintenance = await Maintenance.findById(maintenance._id)
      .populate("bike", "name brand type image")
      .populate("createdBy", "name");

    res.status(201).json(populatedMaintenance);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/admin/maintenance/:id
// @desc    Update maintenance record
// @access  Private/Admin
router.put("/:id", async (req, res) => {
  try {
    const { status, completedDate, notes, cost } = req.body;

    const maintenance = await Maintenance.findById(req.params.id);

    if (!maintenance) {
      return res.status(404).json({ message: "Maintenance record not found" });
    }

    // Update fields
    if (status) maintenance.status = status;
    if (completedDate) maintenance.completedDate = completedDate;
    if (notes) maintenance.notes = notes;
    if (cost !== undefined) maintenance.cost = cost;

    await maintenance.save();

    // If completed, update bike status back to Available
    if (status === "Completed") {
      await Bike.findByIdAndUpdate(maintenance.bike, { status: "Available" });
    }

    const updatedMaintenance = await Maintenance.findById(maintenance._id)
      .populate("bike", "name brand type image")
      .populate("createdBy", "name");

    res.json(updatedMaintenance);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/admin/maintenance/:id
// @desc    Delete maintenance record
// @access  Private/Admin
router.delete("/:id", async (req, res) => {
  try {
    const maintenance = await Maintenance.findById(req.params.id);

    if (!maintenance) {
      return res.status(404).json({ message: "Maintenance record not found" });
    }

    // Update bike status if maintenance was active
    if (maintenance.status !== "Completed") {
      await Bike.findByIdAndUpdate(maintenance.bike, { status: "Available" });
    }

    await Maintenance.findByIdAndDelete(req.params.id);

    res.json({ message: "Maintenance record deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
