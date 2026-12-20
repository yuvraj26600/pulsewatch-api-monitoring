import User from "../models/User.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { generateAccessToken } from "../utils/jwt.js";

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  const passwordHash = await hashPassword(password);

  const user = await User.create({
    name,
    email,
    passwordHash: passwordHash,
  });

  return res.status(201).json({
    success: true,
    data: {
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    },
  });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  const accessToken = await generateAccessToken(user._id);

  return res.status(200).json({
    success: true,
    message: "Login successful",
    accessToken: accessToken,
    tokenType: "Bearer",
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    },
  });
};
