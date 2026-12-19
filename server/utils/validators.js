export const isValidEmail = (value) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    typeof value !== "string" ||
    !value.trim() ||
    !emailRegex.test(value.trim())
  ) {
    return false;
  }
  return true;
};
