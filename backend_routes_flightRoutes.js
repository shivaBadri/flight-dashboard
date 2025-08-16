import express from "express";
import Flight from "../models/Flight.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

// GET /api/flights?search=&location=&startDate=&endDate=&minDuration=&maxDuration=
router.get("/", auth, async (req, res) => {
  try {
    const { search, location, startDate, endDate, minDuration, maxDuration } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { pilotName: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } }
      ];
    }
    if (location) query.location = location;
    if (startDate || endDate) {
      query.startTime = {};
      if (startDate) query.startTime.$gte = new Date(startDate);
      if (endDate) query.startTime.$lte = new Date(endDate);
    }
    if (minDuration || maxDuration) {
      query.durationMinutes = {};
      if (minDuration) query.durationMinutes.$gte = Number(minDuration);
      if (maxDuration) query.durationMinutes.$lte = Number(maxDuration);
    }

    const flights = await Flight.find(query).sort({ startTime: -1 });
    res.json(flights);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
