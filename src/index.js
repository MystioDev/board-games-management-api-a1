require("dotenv").config();

const express = require("express");
const gamesRouter = require("./routes/games");

const app = express();
const PORT = process.env.PORT || 3000;

// CORS middleware (allows requests from Vue.js frontend without extra packages)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());

// Routes
app.use("/api/games", gamesRouter);

// Handle malformed JSON payloads
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload.",
    });
  }
  return next(err);
});

// Fallback for unknown endpoints
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Endpoint not found.",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
