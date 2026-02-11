import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api, errorSchemas } from "@shared/routes";
import { registerChatRoutes } from "./replit_integrations/chat/routes";
import { chatStorage } from "./replit_integrations/chat/storage";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Register the AI Chat routes (Conversations & Messages)
  registerChatRoutes(app);

  // === Quizzes ===
  app.post(api.quizzes.saveResult.path, async (req, res) => {
    try {
      const input = api.quizzes.saveResult.input.parse(req.body);
      const result = await storage.createQuizResult(input);
      res.status(201).json(result);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.quizzes.listResults.path, async (req, res) => {
    const results = await storage.getQuizResults();
    res.json(results);
  });

  // === SEED DATA ===
  // Create a welcome conversation if none exist
  const existingConversations = await chatStorage.getAllConversations();
  if (existingConversations.length === 0) {
    const welcomeChat = await chatStorage.createConversation("Welcome to CyberChat");
    await chatStorage.createMessage(
      welcomeChat.id,
      "assistant",
      "Hello! I'm your Cybersecurity Assistant. I can help you learn about strong passwords, phishing, safe browsing, and more. What would you like to know about today?"
    );
    console.log("Seeded welcome conversation");
  }

  return httpServer;
}
