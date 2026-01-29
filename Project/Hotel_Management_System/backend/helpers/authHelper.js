// backend/helpers/authHelper.js
import bcrypt from "bcrypt";

/**
 * Hash a plain text password
 * @param {string} password - The plain password to hash
 * @returns {Promise<string>} - Returns hashed password
 */
export const hashPassword = async (password) => {
  try {
    const saltRounds = 10; // Number of salt rounds
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
  } catch (error) {
    console.error("Error hashing password:", error);
    throw error; // Let controller handle errors
  }
};

/**
 * Compare a plain password with a hashed password
 * @param {string} password - Plain password
 * @param {string} hashedPassword - Hashed password stored in DB
 * @returns {Promise<boolean>} - true if match, false otherwise
 */
export const comparePassword = async (password, hashedPassword) => {
  try {
    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
  } catch (error) {
    console.error("Error comparing passwords:", error);
    throw error; // Let controller handle errors
  }
};
