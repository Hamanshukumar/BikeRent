import mongoose from "mongoose";

const bikeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Bike name is required"],
    trim: true,
  },
  brand: {
    type: String,
    required: [true, "Brand is required"],
    trim: true,
  },
  type: {
    type: String,
    required: [true, "Bike type is required"],
    enum: ["Mountain", "Road", "Electric", "Hybrid", "BMX", "Cruiser", "Sport", "Adventure Touring", "Naked", "Retro", "Superbike"],
  },
  image: {
    type: String,
    required: [true, "Image URL is required"],
  },
  pricePerDay: {
    type: Number,
    required: [true, "Price per day is required"],
    min: 0,
  },
  pricePerHour: {
    type: Number,
    required: [true, "Price per hour is required"],
    min: 0,
  },
  status: {
    type: String,
    enum: ["Available", "Rented", "Maintenance"],
    default: "Available",
  },
  specs: {
    gears: {
      type: String,
      default: "21-speed",
    },
    engine: {
      type: String,
      default: "",
    },
    transmission: {
      type: String,
      default: "",
    },
    frameSize: {
      type: String,
      enum: ["Small", "Medium", "Large", "X-Large"],
      default: "Medium",
    },
    color: {
      type: String,
      default: "Black",
    },
    weight: {
      type: String,
      default: "12 kg",
    },
  },
  description: {
    type: String,
    default: "",
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5,
  },
  totalRentals: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Bike", bikeSchema);
