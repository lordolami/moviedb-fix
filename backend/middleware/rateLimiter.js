const rateLimitStore = new Map();

export const rateLimiter = () => {
  return (req, res, next) => {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const key = `${userId}-${req.path}`;
    const now = Date.now();
    const windowMs = 60 * 1000;
    const max = 100;

    if (!rateLimitStore.has(key)) {
      rateLimitStore.set(key, []);
    }

    const userRequests = rateLimitStore.get(key);
    const validRequests = userRequests.filter(
      (timestamp) => now - timestamp < windowMs
    );

    if (validRequests.length >= max) {
      return res.status(429).json({
        message: 'Too many requests. Please try again in 1 minute.'
      });
    }

    validRequests.push(now);
    rateLimitStore.set(key, validRequests);

    if (Math.random() < 0.01) {
      cleanupRateLimitStore(windowMs);
    }

    next();
  };
};

export const watchlistRateLimiter = () => {
  return (req, res, next) => {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const key = `${userId}-watchlist-operations`;
    const now = Date.now();
    const windowMs = 2 * 60 * 1000;
    const max = 10;

    if (!rateLimitStore.has(key)) {
      rateLimitStore.set(key, []);
    }

    const userRequests = rateLimitStore.get(key);
    const validRequests = userRequests.filter(
      (timestamp) => now - timestamp < windowMs
    );

    if (validRequests.length >= max) {
      return res.status(429).json({
        message: 'Too many watchlist operations. You can add or remove movies up to 10 times within 2 minutes.'
      });
    }

    validRequests.push(now);
    rateLimitStore.set(key, validRequests);

    if (Math.random() < 0.01) {
      cleanupRateLimitStore(windowMs);
    }

    next();
  };
};

function cleanupRateLimitStore(windowMs) {
  const now = Date.now();

  for (const [key, timestamps] of rateLimitStore.entries()) {
    const validTimestamps = timestamps.filter(
      (timestamp) => now - timestamp < windowMs
    );

    if (validTimestamps.length === 0) {
      rateLimitStore.delete(key);
    } else {
      rateLimitStore.set(key, validTimestamps);
    }
  }
}

export default rateLimiter;
