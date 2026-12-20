import Monitor from "../models/Monitor.js";

export const createMonitor = async (req, res) => {
  const { name, url, interval } = req.body ?? {};
  const userId = req.user.id;

  const monitor = await Monitor.create({
    name,
    url,
    interval,
    userId,
  });

  return res.status(201).json({
    success: true,
    data: monitor,
  });
};

export const getAllMonitors = async (req, res) => {
  const monitors = await Monitor.find({ userId: req.user.id });
  return res.status(200).json({
    success: true,
    count: monitors.length,
    data: monitors,
  });
};

export const getMonitorById = async (req, res) => {
  const id = req.params.id;

  const monitor = await Monitor.findOne({
    _id: id,
    userId: req.user.id,
  });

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
};

export const deleteMonitorById = async (req, res) => {
  const id = req.params.id;

  const deletedMonitor = await Monitor.findOneAndDelete({
    _id: id,
    userId: req.user.id,
  });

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
};

export const updateMonitorById = async (req, res) => {
  const id = req.params.id;
  const body = req.body;

  const updates = {};

  if (Object.hasOwn(body, "name")) {
    updates.name = body.name;
  }

  if (Object.hasOwn(body, "url")) {
    updates.url = body.url;
  }

  if (Object.hasOwn(body, "interval")) {
    updates.interval = body.interval;
  }

  const updatedMonitor = await Monitor.findOneAndUpdate(
    { _id: id, userId: req.user.id },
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
};
