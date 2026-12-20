import "dotenv/config";
import { jwtVerify } from "jose";
import { jwtSecret } from "../config/jwt.js";
import { generateAccessToken } from "../utils/jwt.js";

const token = await generateAccessToken("test-user-123");

const { payload, protectedHeader } = await jwtVerify(token, jwtSecret, {
  algorithms: ["HS256"],
});

console.log(
  protectedHeader.alg,
  payload.sub,
  payload.iat,
  payload.exp,
  payload.exp - payload.iat,
);
