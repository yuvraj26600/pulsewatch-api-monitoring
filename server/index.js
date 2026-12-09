import express from "express";
import { randomUUID } from "node:crypto";

const app = express();
const PORT = 5000;

app.use(express.json());

let monitors = [];

app.post("/api/v1/monitors", (req, res) => {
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

  const monitor = {
    id: randomUUID(),
    name: name.trim(),
    url: url.trim(),
    interval,
    status: "UNKNOWN",
    createdAt: new Date().toISOString(),
  };

  monitors.push(monitor);

  return res.status(201).json({
    success: true,
    message: "Monitor created successfully",
    data: monitor,
  });
});

app.get("/api/v1/monitors/:id", (req, res) => {
  const id = req.params.id;

  const monitor = monitors.find((monitor) => id === monitor.id);

  if (monitor === undefined) {
    return res.status(404).json({
      success: false,
      message: "Monitor not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: monitor,
  });
});

app.patch("/api/v1/monitors/:id", (req, res) => {
  const id = req.params.id;
  const monitor = monitors.find((monitor) => monitor.id === id);

  if (monitor === undefined) {
    return res.status(404).json({
      success: false,
      message: "Not found",
    });
  }
  if (
    req.body === null ||
    typeof req.body !== "object" ||
    Array.isArray(req.body)
  ) {
    return res.status(400).json({
      success: false,
      message: "Request body must be a JSON object",
    });
  }
  if (Object.keys(req.body).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Nothing to update",
    });
  }
  const obj = req.body;

  const allowedFields = ["name", "url", "interval"];

  const invalidFields = Object.keys(obj).filter(
    (field) => !allowedFields.includes(field),
  );

  if (invalidFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Only  name, url, interval can be updated",
    });
  }

  if (
    Object.hasOwn(obj, "name") &&
    (typeof obj.name !== "string" || !obj.name.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Correct Name is required",
    });
  }

  if (
    Object.hasOwn(obj, "url") &&
    (typeof obj.url !== "string" || !obj.url.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Correct Url is required",
    });
  }

  if (
    Object.hasOwn(obj, "interval") &&
    (!Number.isInteger(obj.interval) || obj.interval <= 0)
  ) {
    return res.status(400).json({
      success: false,
      message: "Interval must be a positive integer",
    });
  }

  if (Object.hasOwn(obj, "name")) {
    monitor.name = obj.name.trim();
  }
  if (Object.hasOwn(obj, "url")) {
    monitor.url = obj.url.trim();
  }
  if (Object.hasOwn(obj, "interval")) {
    monitor.interval = obj.interval;
  }

  return res.status(200).json({
    success: true,
    message: "Data Updated",
    data: monitor,
  });
});

app.delete("/api/v1/monitors/:id", (req, res) => {
  const id = req.params.id;
  const monitor = monitors.find((monitor) => monitor.id === id);

  if (monitor === undefined) {
    return res.status(404).json({
      success: false,
      message: "Not found",
    });
  }

  monitors = monitors.filter((monitor) => monitor.id !== id);

  return res.status(200).json({
    success: true,
    message: "Deleted Successfully",
    data: monitor,
  });
});

app.get("/api/v1/monitors", (req, res) => {
  return res.status(200).json({
    success: true,
    count: monitors.length,
    data: monitors,
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PulseWatch server is running",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
