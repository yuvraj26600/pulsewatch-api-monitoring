import { SignJWT } from "jose";
import { jwtSecret, jwtAccessTokenTtl } from "../config/jwt.js";

export const generateAccessToken = async (userId) => {
  const jwt = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(userId))
    .setIssuedAt()
    .setExpirationTime(jwtAccessTokenTtl)
    .sign(jwtSecret);

  return jwt;
};
