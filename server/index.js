import express from "express";

const app = express();
const PORT = 5000;

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PulseWatch server is running",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
