import { hashPassword, verifyPassword } from "../utils/password.js";

const password = "DummyTestPassword123!";
const wrongPassword = "WrongDummyPassword123!";

const hash1 = await hashPassword(password);
const hash2 = await hashPassword(password);

console.log("Hash generated:", typeof hash1 === "string");
console.log("Different hashes:", hash1 !== hash2);

console.log("Correct password:", await verifyPassword(password, hash1));

console.log("Wrong password:", await verifyPassword(wrongPassword, hash1));
