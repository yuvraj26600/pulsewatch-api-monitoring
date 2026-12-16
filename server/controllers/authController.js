import User from "../models/User.js";
import { hashPassword } from "../utils/password.js";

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
