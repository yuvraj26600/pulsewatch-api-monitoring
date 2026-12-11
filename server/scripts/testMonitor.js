import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Monitor from "../models/Monitor.js";

const testDatabase = async () => {
  try {
    await connectDB();

    const monitor = await Monitor.create({
      name: "PulseWatch Test Monitor",
      url: "https://example.com/health",
      interval: 60,
    });

    console.log("Monitor saved successfully!");
    console.log(monitor);
  } catch (error) {
    console.error("Database test failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

await testDatabase();
