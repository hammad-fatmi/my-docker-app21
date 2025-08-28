const express = require("express");
const app = express();
const PORT = 3000;

// Home Page
app.get("/", (req, res) => {
  res.send("<h1>Hello! 🚀 This is my first CI/CD website.</h1>");
});

// Health Check (for monitoring in CI/CD)
app.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
