import express from "express";

import {
  validateCreateMonitor,
  validateUpdateMonitor,
} from "../middleware/monitorValidation.js";

import {
  createMonitor,
  getAllMonitors,
  getMonitorById,
  updateMonitorById,
  deleteMonitorById,
} from "../controllers/monitorController.js";

const router = express.Router();

router.post("/", validateCreateMonitor, createMonitor);

router.get("/", getAllMonitors);

router.get("/:id", getMonitorById);

router.patch("/:id", validateUpdateMonitor, updateMonitorById);

router.delete("/:id", deleteMonitorById);

export default router;
