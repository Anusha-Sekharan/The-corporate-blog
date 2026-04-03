import { z } from 'zod';

export const postSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  content: z.record(z.string(), z.any()),
  excerpt: z.string().optional(),
  categoryIds: z.array(z.string()).optional(),
  authorId: z.string()
});

export const userSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2)
});

// Zod validation middleware
import { Request, Response, NextFunction } from 'express';

export const validateRequest = (schema: z.ZodObject<any, any>) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync(req.body);
      next();
    } catch (error) {
      res.status(400).json(error);
    }
  };
};
