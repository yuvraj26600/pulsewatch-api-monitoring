import express from "express";

import { authenticate } from "../middleware/authenticate.js";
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

router.post("/", authenticate, validateCreateMonitor, createMonitor);

router.get("/", authenticate, getAllMonitors);

router.get("/:id", authenticate, getMonitorById);

router.patch("/:id", authenticate, validateUpdateMonitor, updateMonitorById);

router.delete("/:id", authenticate, deleteMonitorById);

export default router;
