if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing in .env");
}

// Convert the secret string into Uint8Array
// Because .env file gives data in string format which then converted into Bytes by TextEncoder class
export const jwtSecret = new TextEncoder().encode(process.env.JWT_SECRET);

export const jwtAccessTokenTtl = process.env.JWT_ACCESS_TOKEN_TTL || "15m";
