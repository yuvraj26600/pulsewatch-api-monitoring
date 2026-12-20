import { jwtVerify } from "jose";
import { jwtSecret } from "../config/jwt.js";

export const authenticate = async (req, res, next) => {
  // Step 1: Read Authorization header
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Authentication token is required",
    });
  }

  // Step 2: Extract Bearer token
  const match = authHeader.match(/^Bearer\s+([^\s]+)$/i);

  if (!match) {
    return res.status(401).json({
      success: false,
      message: "Invalid authentication header",
    });
  }

  const token = match[1];

  // Step 3: Verify JWT
  try {
    const { payload } = await jwtVerify(token, jwtSecret, {
      algorithms: ["HS256"],
    });

    // Step 4: Check user ID
    if (typeof payload.sub !== "string" || !payload.sub) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token",
      });
    }

    // Step 5: Attach authenticated user
    req.user = {
      id: payload.sub,
    };

    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token",
    });
  }
};
