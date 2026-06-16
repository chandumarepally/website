import { pgTable, serial, text, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const festivalTemplatesTable = pgTable("festival_templates", {
  id: serial("id").primaryKey(),
  festival: text("festival").notNull(),
  message: text("message").notNull(),
  emoji: text("emoji"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertFestivalTemplateSchema = createInsertSchema(festivalTemplatesTable).omit({ id: true, createdAt: true });
export type InsertFestivalTemplate = z.infer<typeof insertFestivalTemplateSchema>;
export type FestivalTemplate = typeof festivalTemplatesTable.$inferSelect;
