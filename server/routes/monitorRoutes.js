import express from "express";

import {
  createMonitor,
  getAllMonitors,
  getMonitorById,
  updateMonitorById,
  deleteMonitorById,
} from "../controllers/monitorController.js";

const router = express.Router();

router.post("/", createMonitor);

router.get("/", getAllMonitors);

router.get("/:id", getMonitorById);

router.patch("/:id", updateMonitorById);

router.delete("/:id", deleteMonitorById);

export default router;
