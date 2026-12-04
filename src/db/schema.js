const {
  mysqlTable,
  int,
  varchar,
  text,
  boolean,
} = require("drizzle-orm/mysql-core");

const games = mysqlTable("games", {
  id: int("id").primaryKey().autoincrement(),
  title: varchar("title", { length: 255 }).notNull(),
  category: varchar("category", { length: 255 }).notNull(),
  image: text("image").notNull(),
  isAvailable: boolean("is_available").notNull().default(true),
});

module.exports = { games };
