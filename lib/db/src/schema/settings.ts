import { pgTable, serial, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const businessHoursTable = pgTable("business_hours", {
  id: serial("id").primaryKey(),
  hours: jsonb("hours").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertBusinessHoursSchema = createInsertSchema(businessHoursTable).omit({ id: true, updatedAt: true });
export type InsertBusinessHours = z.infer<typeof insertBusinessHoursSchema>;
export type BusinessHours = typeof businessHoursTable.$inferSelect;
