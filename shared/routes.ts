import { z } from 'zod';
import { insertConversationSchema, insertMessageSchema, insertQuizResultSchema, conversations, messages, quiz_results } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  conversations: {
    list: {
      method: 'GET' as const,
      path: '/api/conversations' as const,
      responses: {
        200: z.array(z.custom<typeof conversations.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/conversations' as const,
      input: z.object({ title: z.string().optional() }),
      responses: {
        201: z.custom<typeof conversations.$inferSelect>(),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/conversations/:id' as const,
      responses: {
        200: z.object({
          id: z.number(),
          title: z.string(),
          createdAt: z.string().or(z.date()),
          messages: z.array(z.custom<typeof messages.$inferSelect>())
        }),
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/conversations/:id' as const,
      responses: {
        204: z.void(),
      },
    },
  },
  messages: {
    create: {
      method: 'POST' as const,
      path: '/api/conversations/:id/messages' as const,
      input: z.object({ content: z.string() }),
      responses: {
        // This endpoint streams, so the response type here is just the initial ack or we treat it as special
        200: z.void(), 
      },
    },
  },
  quizzes: {
    saveResult: {
      method: 'POST' as const,
      path: '/api/quiz-results' as const,
      input: insertQuizResultSchema,
      responses: {
        201: z.custom<typeof quiz_results.$inferSelect>(),
      },
    },
    listResults: {
      method: 'GET' as const,
      path: '/api/quiz-results' as const,
      responses: {
        200: z.array(z.custom<typeof quiz_results.$inferSelect>()),
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
