const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const isProduction = process.env.NODE_ENV === 'production';

function resolveJwtSecret() {
  const configured = process.env.JWT_SECRET;
  if (configured && configured.trim().length >= 32) {
    return configured.trim();
  }
  if (isProduction) {
    throw new Error(
      '[LifeDrop Security Fatal]: JWT_SECRET must be set to at least 32 characters in production.'
    );
  }
  // Ephemeral CSPRNG secret for local/development runs without a configured .env
  return crypto.randomBytes(32).toString('hex');
}

const JWT_SECRET = resolveJwtSecret();

function signToken(user) {
  return jwt.sign(
    {
      userId: user._id.toString(),
      role: user.role,
      email: user.email
    },
    JWT_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: '24h'
    }
  );
}

function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
}

function tryVerifyAuthHeader(authHeader) {
  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice(7).trim();
  if (!token) return null;
  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}

function maskPhone(phone, fallback = '') {
  if (!phone || typeof phone !== 'string' || phone.length < 7) {
    return fallback;
  }
  return `${phone.slice(0, 3)}****${phone.slice(-3)}`;
}

function safeServerError(res, message, error) {
  return res.status(500).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && error ? { error: error.message } : {})
  });
}

module.exports = {
  signToken,
  verifyToken,
  tryVerifyAuthHeader,
  maskPhone,
  safeServerError
};
