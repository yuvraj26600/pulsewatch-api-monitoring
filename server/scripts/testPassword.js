import { hashPassword, verifyPassword } from "../utils/password.js";

const hash1 = await hashPassword("raghu12");
console.log(hash1);

const hash2 = await hashPassword("raghu12");
console.log(hash2);

console.log(hash1 === hash2);

const isValid1 = await verifyPassword("raghu12", hash1);
console.log(isValid1);

const isValid2 = await verifyPassword("raghu12", hash2);
console.log(isValid2);
