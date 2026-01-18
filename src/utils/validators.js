
// Check if email format is valid
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email regex
  return regex.test(email);
};

// Validate password length
export const isValidPassword = (password) => {
  return password.length >= 6; // Minimum 6 characters
};

// Validate username length
export const isValidUsername = (username) => {
  return username.length >= 3; // Minimum 3 characters
};