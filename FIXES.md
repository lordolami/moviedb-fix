# watchlistController.js

## Fix 1 - line 39, add this line before the res.status(201) line:
await Watchlist.create({ user: userId, movie: movieId });

## Fix 2 - line 65, add these 2 lines before the res.json success line:
const result = await Watchlist.findOneAndDelete({ user: userId, movie: movieId });
if (!result) return res.status(404).json({ message: 'Movie not found in watchlist' });

## Fix 3 - line 82, change:
const isInWatchlist = await Watchlist.find({ user: userId, movie: movieId });
# to:
const isInWatchlist = await Watchlist.findOne({ user: userId, movie: movieId });

## Fix 4 - line 84, change:
res.json({ isInWatchlist });
# to:
res.json({ inWatchlist: !!isInWatchlist });

---

# watchlistRoutes.js

## Fix 5 - line 3, add:
import { watchlistRateLimiter } from '../middleware/rateLimiter.js';

## Fix 6 - line 16, change:
router.post('/add', addToWatchlist);
# to:
router.post('/add', watchlistRateLimiter(), addToWatchlist);

## Fix 7 - line 17, change:
router.post('/remove', removeFromWatchlist);
# to:
router.post('/remove', watchlistRateLimiter(), removeFromWatchlist);

---

# rateLimiter.js

## Fix 8 - line 20, change >= to <:
(timestamp) => now - timestamp < windowMs

## Fix 9 - line 57, change >= to <:
(timestamp) => now - timestamp < windowMs
