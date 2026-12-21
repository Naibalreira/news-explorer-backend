const { rateLimit } = require('express-rate-limit');
const { MESSAGES } = require('../utils/constants');

// Limita cada IP a 100 solicitações a cada 15 minutos
module.exports = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: MESSAGES.TOO_MANY_REQUESTS },
});
