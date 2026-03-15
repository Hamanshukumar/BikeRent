import express from "express";
import DamageReport from "../models/DamageReport.js";
import Booking from "../models/Booking.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// @route   POST /api/damage-reports
// @desc    Create damage report
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const { bookingId, description, imageUrl, severity } = req.body;

    // Verify booking exists and belongs to user
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Create damage report
    const damageReport = await DamageReport.create({
      booking: bookingId,
      bike: booking.bike,
      user: req.user._id,
      description,
      imageUrl,
      severity: severity || "Minor",
    });

    const populatedReport = await DamageReport.findById(damageReport._id)
      .populate("bike", "name brand type")
      .populate("user", "name email");

    res.status(201).json(populatedReport);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/damage-reports/my-reports
// @desc    Get user's damage reports
// @access  Private
router.get("/my-reports", protect, async (req, res) => {
  try {
    const reports = await DamageReport.find({ user: req.user._id })
      .populate("bike", "name brand type image")
      .populate("booking", "startDate endDate")
      .sort({ createdAt: -1 });

    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/damage-reports/admin
// @desc    Get all damage reports (Admin only)
// @access  Private/Admin
router.get("/admin", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.query;

    let query = {};
    if (status) {
      query.status = status;
    }

    const reports = await DamageReport.find(query)
      .populate("bike", "name brand type image")
      .populate("user", "name email phone")
      .populate("booking", "startDate endDate totalPrice")
      .sort({ createdAt: -1 });

    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/damage-reports/:id
// @desc    Update damage report (Admin only)
// @access  Private/Admin
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const { status, adminNotes, additionalCharges } = req.body;

    const report = await DamageReport.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Damage report not found" });
    }

    if (status) report.status = status;
    if (adminNotes) report.adminNotes = adminNotes;
    if (additionalCharges !== undefined)
      report.additionalCharges = additionalCharges;
    if (status === "Resolved") report.resolvedAt = new Date();

    await report.save();

    const updatedReport = await DamageReport.findById(report._id)
      .populate("bike", "name brand type image")
      .populate("user", "name email phone")
      .populate("booking", "startDate endDate");

    res.json(updatedReport);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
