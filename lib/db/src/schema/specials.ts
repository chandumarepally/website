import { pgTable, serial, text, numeric, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const todaySpecialTable = pgTable("today_special", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  originalPrice: numeric("original_price", { precision: 10, scale: 2 }),
  imageUrl: text("image_url"),
  badgeText: text("badge_text").notNull().default("Today's Special"),
  isActive: boolean("is_active").notNull().default(true),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertTodaySpecialSchema = createInsertSchema(todaySpecialTable).omit({ id: true, updatedAt: true });
export type InsertTodaySpecial = z.infer<typeof insertTodaySpecialSchema>;
export type TodaySpecial = typeof todaySpecialTable.$inferSelect;
