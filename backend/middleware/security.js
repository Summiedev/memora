const crypto = require('crypto');
const mongoSanitize = require('express-mongo-sanitize');

const requestId = (req, res, next) => {
  const id = crypto.randomUUID();
  req.id = id;
  res.setHeader('X-Request-ID', id);
  next();
};

const trustProxy = (app) => {
  app.set('trust proxy', 1);
};

const sanitizeData = () => {
  const options = { replaceWith: '_' };

  const reportSanitized = (req, key) => {
    if (process.env.NODE_ENV === 'production') {
      console.warn(`[SECURITY] Blocked NoSQL injection attempt in ${key} from IP ${req.ip}`);
    }
  };

  return (req, res, next) => {
    // Express 5 exposes req.query as a getter. express-mongo-sanitize 2.2
    // tries to assign a new object to it, which throws on every request.
    // Sanitize mutable containers in place and reject unsafe query keys.
    for (const key of ['body', 'params', 'headers']) {
      const target = req[key];
      if (!target) continue;

      if (mongoSanitize.has(target)) reportSanitized(req, key);
      mongoSanitize.sanitize(target, options);
    }

    const query = req.query;
    if (query && mongoSanitize.has(query)) {
      reportSanitized(req, 'query');
      return res.status(400).json({ error: 'Invalid query parameter names' });
    }

    next();
  };
};

const disablePoweredBy = (req, res, next) => {
  res.removeHeader('X-Powered-By');
  next();
};

const securityHeaders = (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  next();
};

module.exports = {
  requestId,
  trustProxy,
  sanitizeData,
  disablePoweredBy,
  securityHeaders,
};
