import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";

import Monitor from "./models/Monitor.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(express.json());

let monitors = [];

app.post("/api/v1/monitors", async (req, res) => {
  try {
    const { name, url, interval } = req.body ?? {};
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof url !== "string" ||
      !url.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Name and URL are required",
      });
    }

    if (!Number.isInteger(interval) || interval <= 0) {
      return res.status(400).json({
        success: false,
        message: "Interval must be a positive integer",
      });
    }

    const monitor = await Monitor.create({
      name: name.trim(),
      url: url.trim(),
      interval,
    });

    return res.status(201).json({
      success: true,
      data: monitor,
    });
  } catch (error) {
    console.error(error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

app.get("/api/v1/monitors/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const monitor = await Monitor.findById(id);

    if (monitor === null) {
      return res.status(404).json({
        success: false,
        message: "Monitor not found for this id",
      });
    }

    return res.status(200).json({
      success: true,
      data: monitor,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid monitor ID",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

app.patch("/api/v1/monitors/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const body = req.body;

    if (body === null || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({
        success: false,
        message: "Request body must be a JSON object",
      });
    }

    if (Object.keys(body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Nothing to update",
      });
    }

    const allowedFields = ["name", "url", "interval"];

    const invalidFields = Object.keys(body).filter(
      (field) => !allowedFields.includes(field),
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Only name, url and interval can be updated",
      });
    }

    const updates = {};

    if (Object.hasOwn(body, "name")) {
      if (typeof body.name !== "string" || !body.name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Valid name is required",
        });
      }

      updates.name = body.name.trim();
    }

    if (Object.hasOwn(body, "url")) {
      if (typeof body.url !== "string" || !body.url.trim()) {
        return res.status(400).json({
          success: false,
          message: "Valid URL is required",
        });
      }

      updates.url = body.url.trim();
    }

    if (Object.hasOwn(body, "interval")) {
      if (!Number.isInteger(body.interval) || body.interval <= 0) {
        return res.status(400).json({
          success: false,
          message: "Interval must be a positive integer",
        });
      }

      updates.interval = body.interval;
    }

    const updatedMonitor = await Monitor.findByIdAndUpdate(
      id,
      { $set: updates },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (updatedMonitor === null) {
      return res.status(404).json({
        success: false,
        message: "Monitor not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Monitor updated successfully",
      data: updatedMonitor,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid monitor ID",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

app.delete("/api/v1/monitors/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const deletedMonitor = await Monitor.findByIdAndDelete(id);

    if (deletedMonitor === null) {
      return res.status(404).json({
        success: false,
        message: "Not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Deleted Successfully",
      data: deletedMonitor,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid monitor id",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

app.get("/api/v1/monitors", async (req, res) => {
  try {
    const monitors = await Monitor.find();
    return res.status(200).json({
      success: true,
      count: monitors.length,
      data: monitors,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PulseWatch server is running",
  });
});

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
