import jwt from 'jsonwebtoken';
import { ApiError } from './ApiError.js';

const TOKEN_ISSUER = 'eventra-api';

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET?.trim() ?? '';
  if (!secret) {
    throw new ApiError(
      500,
      'JWT_SECRET is not configured. Set JWT_SECRET in server/.env before using authentication.'
    );
  }
  return secret;
};

export const signAccessToken = (user) => {
  const secret = getJwtSecret();
  const expiresIn = process.env.JWT_EXPIRES_IN?.trim() || '7d';

  return jwt.sign(
    {
      sub: String(user._id ?? user.id),
      role: user.role,
    },
    secret,
    {
      expiresIn,
      issuer: TOKEN_ISSUER,
    }
  );
};

export const verifyAccessToken = (token) => {
  const secret = getJwtSecret();
  return jwt.verify(token, secret, { issuer: TOKEN_ISSUER });
};
