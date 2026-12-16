import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Monitor from "../models/Monitor.js";
import User from "../models/User.js";

const testDatabase = async () => {
  try {
    await connectDB();

    const user = await User.create({
      name: "raghu",
      email: "abcs12@gmail.com",
      passwordHash: "jasjfj3232",
    });
    // const user = await User.findOne({
    //   email: "abc12@gmail.com",
    // });
    // const user = await User.findOne({
    //   email: "abc12@gmail.com",
    // }).select("+passwordHash");

    console.log("User saved successfully!");
    console.log(user);
  } catch (error) {
    console.error(error.name);
    console.error(error.code);

    console.error("Database test failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

await testDatabase();
