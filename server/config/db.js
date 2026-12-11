import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import "dotenv/config";
import mongoose from "mongoose";

const connectDB = async () => {
  const mongoURL = process.env.MONGODB_URL;

  if (!mongoURL) {
    throw new Error("MONGODB_URL is missing in .env");
  }

  const connection = await mongoose.connect(mongoURL, {
    dbName: process.env.DB_NAME || "PulseWatch",
  });

  console.log(`MongoDB connected: ${connection.connection.host}`);
};

export default connectDB;
