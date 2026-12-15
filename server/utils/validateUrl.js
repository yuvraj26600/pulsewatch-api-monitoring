export const validateUrl = (value) => {
  if (typeof value !== "string") {
    return false;
  }

  const trimmedUrl = value.trim();

  if (!trimmedUrl) {
    return false;
  }

  try {
    const url = new URL(trimmedUrl);

    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      url.hostname !== ""
    );
  } catch {
    return false;
  }
};
