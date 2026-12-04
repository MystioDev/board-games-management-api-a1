require("dotenv").config();

const db = require("./db");
const { games } = require("./schema");

const initialGames = [
  {
    title: "Catan telepesei",
    category: "Stratégiai",
    image: "https://placehold.co/150x150/d97706/ffffff?text=Catan",
    isAvailable: true,
  },
  {
    title: "Dixit",
    category: "Parti",
    image: "https://placehold.co/150x150/7c3aed/ffffff?text=Dixit",
    isAvailable: false,
  },
  {
    title: "Azul",
    category: "Családi",
    image: "https://placehold.co/150x150/0284c7/ffffff?text=Azul",
    isAvailable: true,
  },
];

async function seed() {
  try {
    const existing = await db.select().from(games);

    if (existing.length > 0) {
      console.log(
        `Database already has ${existing.length} game(s). Skipping seed.`
      );
      process.exit(0);
    }

    await db.insert(games).values(initialGames);
    console.log(`Seeded ${initialGames.length} board games successfully.`);
    process.exit(0);
  } catch (error) {
    console.error("Failed to seed database:", error);
    process.exit(1);
  }
}

seed();
