import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { watchlistRateLimiter } from '../middleware/rateLimiter.js';
import {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  checkWatchlistStatus
} from '../controllers/watchlistController.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', getWatchlist);
router.get('/check/:movieId', checkWatchlistStatus);
router.post('/add', watchlistRateLimiter(), addToWatchlist);
router.post('/remove', watchlistRateLimiter(), removeFromWatchlist);

export default router;
