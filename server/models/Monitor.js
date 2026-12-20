import mongoose from "mongoose";
import { validateUrl } from "../utils/validateUrl.js";

const monitorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    url: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: validateUrl,
        message: "URL must be a valid HTTP or HTTPS URL",
      },
    },

    interval: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Interval must be an integer",
      },
    },
    status: {
      type: String,
      enum: ["UP", "DOWN", "UNKNOWN"],
      default: "UNKNOWN",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

const Monitor = mongoose.model("Monitor", monitorSchema);

export default Monitor;
