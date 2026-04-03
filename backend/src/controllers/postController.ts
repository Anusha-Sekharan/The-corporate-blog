import { Request, Response } from 'express';
import { prisma } from '../index';

// [Day 4] POST /posts (create draft)
export const createPost = async (req: Request, res: Response) => {
  const { title, slug, content, excerpt, categoryIds, authorId } = req.body;
  
  try {
    const newPost = await prisma.post.create({
      data: {
        title,
        slug,
        content,
        excerpt,
        status: 'DRAFT',
        authorId,
        // categories connection would go here
      }
    });
    res.json(newPost);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// [Day 1] GET /posts/slug/:slug (Published only)
export const getPostBySlug = async (req: Request, res: Response) => {
  const slug = req.params.slug as string;
  try {
    const requestHash = req.ip + (req.headers['user-agent'] || '');
    
    const post = await prisma.post.findFirst({
      where: { slug, status: 'PUBLISHED', publishedAt: { not: null } },
      include: { author: { select: { name: true } }, categories: { include: { category: true } }, images: true }
    });

    if (!post) return res.status(404).json({ message: 'Not found' });

    // [Week 3 Day 2] Increment view count
    await prisma.post.update({
      where: { id: post.id },
      data: { viewsCount: { increment: 1 } }
    });

    res.json(post);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// [Day 3] PUT /posts/:id/publish
export const publishPost = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    // Add transaction safety
    const updated = await prisma.$transaction(async (tx: any) => {
      const post = await tx.post.findUnique({ where: { id } });
      if (!post || !post.title || !post.slug) throw new Error("Validation failed");

      return await tx.post.update({
        where: { id },
        data: { status: 'PUBLISHED', publishedAt: new Date() }
      });
    });

    // Audit logging [Week 2 Day 3]
    await prisma.auditLog.create({
      data: { action: 'PUBLISH_POST', userId: (req as any).user?.id || null, details: { postId: id } }
    });

    // TODO: Trigger Vercel On-Demand ISR manually via webhook
    
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// [Week 3 Day 1] Internal suggestions
export const getInternalSuggestions = async (req: Request, res: Response) => {
  // Logic based on shared categories
  try {
    const related = await prisma.post.findMany({
      where: { status: 'PUBLISHED' },
      take: 3
    });
    res.json(related);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// [Week 3 Day 2] Popular
export const getPopularPosts = async (req: Request, res: Response) => {
  try {
    const popular = await prisma.post.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { viewsCount: 'desc' },
      take: 5
    });
    res.json(popular);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// [Week 3 Day 3] Advanced Search
export const searchPosts = async (req: Request, res: Response) => {
  const { q } = req.query;
  try {
    // Ideally tsvector query. Fallback to basic search via Prisma filtering on PostgreSQL
    const posts = await prisma.post.findMany({
      where: {
        status: 'PUBLISHED',
        OR: [
          { title: { contains: q as string, mode: 'insensitive' } },
          { excerpt: { contains: q as string, mode: 'insensitive' } }
        ]
      }
    });
    res.json(posts);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
