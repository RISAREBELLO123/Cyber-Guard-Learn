import { db } from "./db";
import { quiz_results, type InsertQuizResult, type QuizResult } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Quiz Results
  createQuizResult(result: InsertQuizResult): Promise<QuizResult>;
  getQuizResults(): Promise<QuizResult[]>;
}

export class DatabaseStorage implements IStorage {
  async createQuizResult(result: InsertQuizResult): Promise<QuizResult> {
    const [saved] = await db.insert(quiz_results).values(result).returning();
    return saved;
  }

  async getQuizResults(): Promise<QuizResult[]> {
    return await db.select().from(quiz_results).orderBy(desc(quiz_results.createdAt));
  }
}

export const storage = new DatabaseStorage();
