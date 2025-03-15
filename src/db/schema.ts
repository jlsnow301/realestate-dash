import { integer, pgTable, point, text } from "drizzle-orm/pg-core";

export const propertiesTable = pgTable("properties", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  coordinates: point("coordinates").notNull(),
  rating: integer("rating"),
  price: integer("price"),
});

export type Property = typeof propertiesTable.$inferSelect;
