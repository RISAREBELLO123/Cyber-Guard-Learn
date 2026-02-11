import { pgTable, text, serial, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Re-export chat models from the integration if needed, or define them here to be safe and unified.
// Since the blueprint added shared/models/chat.ts, we can try to import/export or just redefine compatible versions.
// To avoid conflicts, I will define the structure here as the primary source of truth for the app, 
// and ensure the backend uses this or maps to it.
// Actually, the blueprint's `chat/storage.ts` imports from `@shared/schema`. 
// So I MUST define the tables here for the blueprint to work!

export const conversations = pgTable("conversations", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  conversationId: integer("conversation_id").notNull().references(() => conversations.id, { onDelete: "cascade" }),
  role: text("role").notNull(), // 'user' or 'assistant'
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Optional: Track user progress or specific quiz results if we move beyond pure chat
export const quiz_results = pgTable("quiz_results", {
  id: serial("id").primaryKey(),
  topic: text("topic").notNull(),
  score: integer("score").notNull(),
  totalQuestions: integer("total_questions").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Schemas
export const insertConversationSchema = createInsertSchema(conversations).omit({ id: true, createdAt: true });
export const insertMessageSchema = createInsertSchema(messages).omit({ id: true, createdAt: true });
export const insertQuizResultSchema = createInsertSchema(quiz_results).omit({ id: true, createdAt: true });

// Types
export type Conversation = typeof conversations.$inferSelect;
export type InsertConversation = z.infer<typeof insertConversationSchema>;
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type QuizResult = typeof quiz_results.$inferSelect;
export type InsertQuizResult = z.infer<typeof insertQuizResultSchema>;
