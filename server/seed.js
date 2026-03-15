import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Bike from "./models/Bike.js";

dotenv.config();

const bikes = [
  {
    name: "Harley-Davidson Street 750",
    brand: "Harley-Davidson",
    type: "Cruiser",
    image:
      "https://imgd.aeplcdn.com/664x374/n/cw/ec/48442/front-three-quarter0.jpeg?q=80",
    pricePerDay: 5000,
    pricePerHour: 800,
    status: "Available",
    specs: {
      engine: "750cc V-Twin",
      transmission: "6-Speed Manual",
      color: "Black Denim",
      weight: "217 kg",
    },
    description:
      "Classic cruiser with smooth power delivery and iconic styling. Perfect for highway cruising and weekend adventures.",
    rating: 4.8,
    totalRentals: 45,
  },
  {
    name: "Honda CB500F",
    brand: "Honda",
    type: "Sport",
    image:
      "https://cdn.bikedekho.com/processedimages/source/5e61df5107eb9.jpg?tr=w-360",
    pricePerDay: 4500,
    pricePerHour: 700,
    status: "Available",
    specs: {
      engine: "471cc Inline-4",
      transmission: "6-Speed Manual",
      color: "Pearl White",
      weight: "189 kg",
    },
    description:
      "Agile sport bike with excellent fuel efficiency and responsive handling. Ideal for experienced riders.",
    rating: 4.9,
    totalRentals: 67,
  },
  {
    name: "BMW R1250 GS Adventure",
    brand: "BMW",
    type: "Adventure Touring",
    image:
      "https://cdn.bikedekho.com/processedimages/bmw/r-1250-gs-adventure/source/r-1250-gs-adventure674ffc6472ff9.jpg?imwidth=360&impolicy=resize",
    pricePerDay: 7500,
    pricePerHour: 1200,
    status: "Available",
    specs: {
      engine: "1254cc Boxer Twin",
      transmission: "6-Speed Manual",
      color: "Light White",
      weight: "249 kg"
    },
    description:
      "Ultimate adventure touring bike with advanced suspension and electronic features. Conquer any terrain.",
    rating: 4.7,
    totalRentals: 89,
  },
  {
    name: "Kawasaki Ninja 400",
    brand: "Kawasaki",
    type: "Sport",
    image:
      "https://imgd.aeplcdn.com/370x208/n/cw/ec/202957/ninja-400-right-side-view.jpeg?isig=0&q=80",
    pricePerDay: 3500,
    pricePerHour: 550,
    status: "Available",
    specs: {
      engine: "399cc Parallel Twin",
      transmission: "6-Speed Manual",
      color: "Emerald Green",
      weight: "168 kg",
    },
    description:
      "Lightweight sport bike perfect for beginners and city commuting. Nimble and easy to handle.",
    rating: 4.6,
    totalRentals: 112,
  },
  {
    name: "Yamaha r3",
    brand: "Yamaha",
    type: "Naked",
    image:
      "https://imgd.aeplcdn.com/1056x594/n/bw/models/colors/yamaha-yzf-r3-2018-magma-black-1518440974926.jpg?20190103151915&q=80",
    pricePerDay: 4800,
    pricePerHour: 750,
    status: "Available",
    specs: {
      engine: "889cc Triple",
      transmission: "6-Speed Manual",
      color: "Graphite Black",
      weight: "193 kg",
    },
    description: "Raw power and agility in a naked bike format. Thrilling performance for urban riding.",
    rating: 4.5,
    totalRentals: 38,
  },
  {
    name: "Royal Enfield Classic 350",
    brand: "Royal Enfield",
    type: "Cruiser",
    image:
      "https://static.gowheelo.com/uploads/admin/bike/82766231-1631-4ede-a25f-76448e2170a6.png",
    pricePerDay: 2500,
    pricePerHour: 400,
    status: "Available",
    specs: {
      engine: "349cc Single Cylinder",
      transmission: "5-Speed Manual",
      color: "Casual Blue",
      weight: "202 kg",
    },
    description:
      "Iconic cruiser with timeless design and reliable performance. Great for casual city rides.",
    rating: 4.9,
    totalRentals: 54,
  },
  {
    name: "Ducati Panigale V4",
    brand: "Ducati",
    type: "Superbike",
    image:
      "https://images.timesdrive.in/photo/msid-151053432,thumbsize-505384/151053432.jpg",
    pricePerDay: 8500,
    pricePerHour: 1350,
    status: "Available",
    specs: {
      engine: "1103cc V4",
      transmission: "6-Speed Manual",
      color: "Ducati Red",
      weight: "198 kg",
    },
    description:
      "Italian superbike engineering with cutting-edge technology. For those seeking ultimate performance.",
    rating: 4.4,
    totalRentals: 76,
  },
  {
    name: "Triumph Street Twin",
    brand: "Triumph",
    type: "Retro",
    image:
      "https://media.triumphmotorcycles.co.uk/image/upload/f_auto/q_auto:eco/sitecoremedialibrary/media-library/images/motorcycles/speed%20twin%20900%202025/speed%20twin%20900%20my25/speed-twin-900-my25-aluminium-silver-rhs-629.png",
    pricePerDay: 5200,
    pricePerHour: 850,
    status: "Available",
    specs: {
      engine: "900cc Twin Cylinder",
      transmission: "5-Speed Manual",
      color: "Matte Black",
      weight: "198 kg",
    },
    description:
      "Modern retro styling with classic British character. Perfect blend of nostalgia and performance.",
    rating: 4.6,
    totalRentals: 93,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Drop collections and recreate
    try {
      await mongoose.connection.dropCollection("users");
      await mongoose.connection.dropCollection("bikes");
      await mongoose.connection.dropCollection("bookings");
      await mongoose.connection.dropCollection("maintenances");
      await mongoose.connection.dropCollection("damagereports");
    } catch (e) {
      // Collections might not exist, ignore errors
    }

    console.log("Cleared existing data");

    // Create admin user
    const admin = await User.create({
      name: "Admin User",
      email: "admin@rideon.com",
      password: "admin123",
      phone: "9876543210",
      role: "admin",
    });
    console.log("Created admin user:", admin.email);

    // Create test user
    const user = await User.create({
      name: "Test User",
      email: "user@rideon.com",
      password: "user123",
      phone: "9876543211",
      role: "user",
    });
    console.log("Created test user:", user.email);

    // Create bikes one by one
    for (const bikeData of bikes) {
      await Bike.create(bikeData);
    }
    console.log(`Created ${bikes.length} bikes`);

    console.log("\n✅ Database seeded successfully!");
    console.log("\n📧 Admin login: admin@rideon.com / admin123");
    console.log("📧 User login: user@rideon.com / user123");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
