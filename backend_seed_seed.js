import dotenv from "dotenv";
import mongoose from "mongoose";
import Flight from "../models/Flight.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/flight_dashboard";

const sampleFlights = [
  { startTime: new Date("2025-08-10T08:30:00Z"), durationMinutes: 120, pilotName: "Aarav Mehta", location: "Hyderabad" },
  { startTime: new Date("2025-08-11T10:15:00Z"), durationMinutes: 95,  pilotName: "Sophia Roy",  location: "Bengaluru" },
  { startTime: new Date("2025-08-12T13:00:00Z"), durationMinutes: 180, pilotName: "Karan Singh", location: "Delhi" },
  { startTime: new Date("2025-08-12T16:45:00Z"), durationMinutes: 75,  pilotName: "Mira Shah",   location: "Mumbai" },
  { startTime: new Date("2025-08-14T06:20:00Z"), durationMinutes: 140, pilotName: "John Doe",    location: "Chennai" }
];

(async () => {
  try {
    await mongoose.connect(MONGO_URI);
    await Flight.deleteMany({});
    await Flight.insertMany(sampleFlights);
    console.log("✅ Seeded flights:", sampleFlights.length);
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
})();
