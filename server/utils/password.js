import argon2 from "argon2";

const ARGON2_OPTIONS = {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
};

export const hashPassword = async (password) => {
  const passwordHash = await argon2.hash(password, ARGON2_OPTIONS);
  return passwordHash;
};

export const verifyPassword = (password, passwordHash) => {
  return argon2.verify(passwordHash, password);
};
