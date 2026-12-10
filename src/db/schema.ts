import { boolean, integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const serviceFeedback = pgTable("service_feedback", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull(),
  helpful: boolean("helpful").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const serviceViews = pgTable("service_views", {
  slug: text("slug").primaryKey(),
  views: integer("views").notNull().default(0),
});
