import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const loyaltyMembersTable = pgTable("loyalty_members", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull().unique(),
  email: text("email"),
  birthday: text("birthday"),
  points: integer("points").notNull().default(0),
  totalVisits: integer("total_visits").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertLoyaltyMemberSchema = createInsertSchema(loyaltyMembersTable).omit({ id: true, createdAt: true, points: true, totalVisits: true });
export type InsertLoyaltyMember = z.infer<typeof insertLoyaltyMemberSchema>;
export type LoyaltyMember = typeof loyaltyMembersTable.$inferSelect;
