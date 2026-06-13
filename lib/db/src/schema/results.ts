import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const resultsTable = pgTable("results", {
  id: serial("id").primaryKey(),
  student_name: text("student_name").notNull(),
  score: integer("score").notNull(),
  total: integer("total").notNull(),
  topics_to_reinforce: text("topics_to_reinforce").notNull().default("[]"),
  mode: text("mode").notNull().default("game"),
  submitted_at: timestamp("submitted_at").notNull().defaultNow(),
});

export const insertResultSchema = createInsertSchema(resultsTable).omit({ id: true, submitted_at: true });
export type InsertResult = z.infer<typeof insertResultSchema>;
export type Result = typeof resultsTable.$inferSelect;
