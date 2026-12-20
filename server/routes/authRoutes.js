import express from "express";

import { loginLimiter } from "../middleware/authLimiter.js";
import { loginUser, registerUser } from "../controllers/authController.js";
import {
  validateLogin,
  validateRegister,
} from "../middleware/authValidation.js";

const router = express.Router();

router.post("/register", validateRegister, registerUser);
router.post("/login", loginLimiter, validateLogin, loginUser);

export default router;
