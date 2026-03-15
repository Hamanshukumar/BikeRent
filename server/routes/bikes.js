import express from "express";
import Bike from "../models/Bike.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// @route   GET /api/bikes
// @desc    Get all bikes with filters
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { type, status, search, minPrice, maxPrice } = req.query;

    let query = {};

    // Filter by type
    if (type && type !== "All") {
      query.type = type;
    }

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Search by name or brand
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { brand: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      query.pricePerDay = {};
      if (minPrice) query.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) query.pricePerDay.$lte = Number(maxPrice);
    }

    const bikes = await Bike.find(query).sort({ createdAt: -1 });
    res.json(bikes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/bikes/:id
// @desc    Get single bike
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);

    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }

    res.json(bike);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/bikes
// @desc    Add new bike (Admin only)
// @access  Private/Admin
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const bike = await Bike.create(req.body);
    res.status(201).json(bike);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/bikes/:id
// @desc    Update bike (Admin only)
// @access  Private/Admin
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const bike = await Bike.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }

    res.json(bike);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/bikes/:id
// @desc    Delete bike (Admin only)
// @access  Private/Admin
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const bike = await Bike.findByIdAndDelete(req.params.id);

    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }

    res.json({ message: "Bike deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PATCH /api/bikes/:id/status
// @desc    Update bike status (Admin only)
// @access  Private/Admin
router.patch("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;

    const bike = await Bike.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }

    res.json(bike);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
