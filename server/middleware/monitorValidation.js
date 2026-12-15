export const validateCreateMonitor = (req, res, next) => {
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
      message: "Request body cannot be empty",
    });
  }

  if (typeof body.name !== "string" || !body.name.trim()) {
    return res.status(400).json({
      success: false,
      message: "Name is required",
    });
  }

  if (typeof body.url !== "string" || !body.url.trim()) {
    return res.status(400).json({
      success: false,
      message: "URL is required",
    });
  }

  if (!Number.isInteger(body.interval) || body.interval <= 0) {
    return res.status(400).json({
      success: false,
      message: "Interval must be a positive integer",
    });
  }

  body.name = body.name.trim();
  body.url = body.url.trim();

  return next();
};

export const validateUpdateMonitor = (req, res, next) => {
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
      message: "Request body cannot be empty",
    });
  }

  const allowedFields = ["name", "url", "interval"];
  const invalidFields = Object.keys(body).filter(
    (field) => !allowedFields.includes(field),
  );

  if (invalidFields.length !== 0) {
    return res.status(400).json({
      success: false,
      message: "Only name, url and interval can be updated",
    });
  }

  if (
    Object.hasOwn(body, "name") &&
    (typeof body.name !== "string" || !body.name.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Valid name is required",
    });
  }

  if (
    Object.hasOwn(body, "url") &&
    (typeof body.url !== "string" || !body.url.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Valid URL is required",
    });
  }

  if (
    Object.hasOwn(body, "interval") &&
    (!Number.isInteger(body.interval) || body.interval <= 0)
  ) {
    return res.status(400).json({
      success: false,
      message: "Interval must be a positive integer",
    });
  }

  if (Object.hasOwn(body, "name")) {
    body.name = body.name.trim();
  }

  if (Object.hasOwn(body, "url")) {
    body.url = body.url.trim();
  }

  return next();
};
