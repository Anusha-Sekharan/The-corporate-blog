import { Router } from 'express';
import { createPost, getPostBySlug, publishPost, getInternalSuggestions, getPopularPosts, searchPosts } from '../controllers/postController';

const router = Router();

router.post('/', createPost);
router.get('/slug/:slug', getPostBySlug);
router.put('/:id/publish', publishPost);
router.get('/:id/internal-suggestions', getInternalSuggestions);
router.get('/popular', getPopularPosts);
router.get('/search', searchPosts);

export default router;
