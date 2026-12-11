import mongoose from "mongoose";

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
  },
  {
    timestamps: true,
  },
);

const Monitor = mongoose.model("Monitor", monitorSchema);

export default Monitor;
