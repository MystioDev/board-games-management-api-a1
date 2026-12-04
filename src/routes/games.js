const express = require("express");
const { eq } = require("drizzle-orm");

const db = require("../db/db");
const { games } = require("../db/schema");

const router = express.Router();

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

// GET /api/games - Fetch all board games
router.get("/", async (req, res) => {
  try {
    const allGames = await db.select().from(games);
    return res.status(200).json(allGames);
  } catch (error) {
    console.error("GET /api/games error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch board games.",
    });
  }
});

// GET /api/games/:id - Fetch a single board game by ID
router.get("/:id", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({
        success: false,
        message: "Invalid game ID.",
      });
    }

    const [game] = await db.select().from(games).where(eq(games.id, id));

    if (!game) {
      return res.status(404).json({
        success: false,
        message: "Board game not found.",
      });
    }

    return res.status(200).json(game);
  } catch (error) {
    console.error("GET /api/games/:id error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch board game.",
    });
  }
});

// POST /api/games - Create a new board game
router.post("/", async (req, res) => {
  try {
    const { title, category, image, isAvailable } = req.body || {};

    if (
      typeof title !== "string" ||
      title.trim() === "" ||
      typeof category !== "string" ||
      category.trim() === "" ||
      typeof image !== "string" ||
      image.trim() === "" ||
      typeof isAvailable !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "All fields (title, category, image, isAvailable) are required, and isAvailable must be a boolean.",
      });
    }

    const [result] = await db.insert(games).values({
      title: title.trim(),
      category: category.trim(),
      image: image.trim(),
      isAvailable,
    });

    const [createdGame] = await db
      .select()
      .from(games)
      .where(eq(games.id, result.insertId));

    return res.status(201).json({
      success: true,
      message: "Board game created successfully.",
      data: createdGame,
    });
  } catch (error) {
    console.error("POST /api/games error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create board game.",
    });
  }
});

// PUT /api/games/:id - Update an existing board game (Bonus)
router.put("/:id", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({
        success: false,
        message: "Invalid game ID.",
      });
    }

    const [existing] = await db.select().from(games).where(eq(games.id, id));

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Board game not found.",
      });
    }

    const { title, category, image, isAvailable } = req.body || {};

    if (
      title === undefined &&
      category === undefined &&
      image === undefined &&
      isAvailable === undefined
    ) {
      return res.status(400).json({
        success: false,
        message:
          "At least one field (title, category, image, isAvailable) must be provided.",
      });
    }

    if (
      title !== undefined &&
      (typeof title !== "string" || title.trim() === "")
    ) {
      return res.status(400).json({
        success: false,
        message: "Title must be a non-empty string.",
      });
    }

    if (
      category !== undefined &&
      (typeof category !== "string" || category.trim() === "")
    ) {
      return res.status(400).json({
        success: false,
        message: "Category must be a non-empty string.",
      });
    }

    if (
      image !== undefined &&
      (typeof image !== "string" || image.trim() === "")
    ) {
      return res.status(400).json({
        success: false,
        message: "Image must be a non-empty string.",
      });
    }

    if (isAvailable !== undefined && typeof isAvailable !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isAvailable must be a boolean.",
      });
    }

    await db
      .update(games)
      .set({
        title: title !== undefined ? title.trim() : existing.title,
        category: category !== undefined ? category.trim() : existing.category,
        image: image !== undefined ? image.trim() : existing.image,
        isAvailable:
          isAvailable !== undefined ? isAvailable : existing.isAvailable,
      })
      .where(eq(games.id, id));

    const [updatedGame] = await db
      .select()
      .from(games)
      .where(eq(games.id, id));

    return res.status(200).json({
      success: true,
      message: "Board game updated successfully.",
      data: updatedGame,
    });
  } catch (error) {
    console.error("PUT /api/games/:id error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update board game.",
    });
  }
});

// DELETE /api/games/:id - Delete a board game by ID
router.delete("/:id", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({
        success: false,
        message: "Invalid game ID.",
      });
    }

    const [existing] = await db.select().from(games).where(eq(games.id, id));

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Board game not found.",
      });
    }

    await db.delete(games).where(eq(games.id, id));

    return res.status(200).json({
      success: true,
      message: "Board game deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE /api/games/:id error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete board game.",
    });
  }
});

module.exports = router;
