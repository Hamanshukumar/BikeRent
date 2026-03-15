import express from "express";
import Booking from "../models/Booking.js";
import Bike from "../models/Bike.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const { bikeId, startDate, endDate } = req.body;

    // Check if bike exists and is available
    const bike = await Bike.findById(bikeId);
    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }

    if (bike.status !== "Available") {
      return res
        .status(400)
        .json({ message: "Bike is not available for booking" });
    }

    // Calculate total days and price
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    const totalPrice = totalDays * bike.pricePerDay;

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      bike: bikeId,
      startDate: start,
      endDate: end,
      totalDays,
      totalPrice,
    });

    // Populate and return
    const populatedBooking = await Booking.findById(booking._id)
      .populate("bike", "name brand type image pricePerDay")
      .populate("user", "name email");

    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/bookings/my-bookings
// @desc    Get current user's bookings
// @access  Private
router.get("/my-bookings", protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("bike", "name brand type image pricePerDay")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/bookings/:id
// @desc    Get booking by ID
// @access  Private
router.get("/:id", protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("bike", "name brand type image pricePerDay specs")
      .populate("user", "name email phone");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Check if user owns this booking or is admin
    if (
      booking.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/bookings/:id/cancel
// @desc    Cancel a booking
// @access  Private
router.put("/:id/cancel", protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Check ownership
    if (
      booking.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Can only cancel pending or confirmed bookings
    if (!["Pending", "Confirmed"].includes(booking.status)) {
      return res.status(400).json({ message: "Cannot cancel this booking" });
    }

    booking.status = "Cancelled";
    await booking.save();

    // Update bike status if needed
    await Bike.findByIdAndUpdate(booking.bike, { status: "Available" });

    res.json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/bookings/admin/all
// @desc    Get all bookings (Admin only)
// @access  Private/Admin
router.get("/admin/all", protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("bike", "name brand type image")
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/bookings/:id/complete
// @desc    Mark booking as complete
// @access  Private/Admin
router.put("/:id/complete", protect, adminOnly, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.status = "Completed";
    await booking.save();

    // Update bike status
    await Bike.findByIdAndUpdate(booking.bike, { status: "Available" });

    res.json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
