export const validateRegister = (req, res, next) => {
  const body = req.body;

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({
      success: false,
      message: "Request body must be a JSON object",
    });
  }

  if (typeof body.name !== "string" || !body.name.trim()) {
    return res.status(400).json({
      success: false,
      message: "Name is required",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    typeof body.email !== "string" ||
    !body.email.trim() ||
    !emailRegex.test(body.email.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  if (typeof body.password !== "string") {
    return res.status(400).json({
      success: false,
      message: "Password must be a string",
    });
  }

  const passwordLength = Array.from(body.password).length;

  if (passwordLength < 5 || passwordLength > 128) {
    return res.status(400).json({
      success: false,
      message: "Password must be between 5 and 128 characters",
    });
  }

  body.name = body.name.trim();
  body.email = body.email.trim().toLowerCase();

  return next();
};
