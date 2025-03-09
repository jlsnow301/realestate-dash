import { integer, pgTable, text } from "drizzle-orm/pg-core";

export const propertiesTable = pgTable("properties", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  latitude: integer("latitude").notNull(),
  longitude: integer("longitude").notNull(),
  rating: integer("rating").notNull(),
});

export type Property = typeof propertiesTable.$inferSelect;
