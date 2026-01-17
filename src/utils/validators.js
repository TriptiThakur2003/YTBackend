export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const isValidPassword = (password) => {
  return password.length >= 6;
};

export const isValidUsername = (username) => {
  return username.length >= 3;
};
