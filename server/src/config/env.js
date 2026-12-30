import dotenv from 'dotenv';

dotenv.config();

const parseOrigins = (rawOrigins) => {
  if (!rawOrigins) {
    return ['http://localhost:5173'];
  }

  return rawOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

const port = Number.parseInt(process.env.PORT ?? '5000', 10);
const rawSaltRounds = Number.parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '12', 10);
const bcryptSaltRounds = Number.isNaN(rawSaltRounds)
  ? 12
  : Math.min(Math.max(rawSaltRounds, 8), 15);

export const env = Object.freeze({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProduction: (process.env.NODE_ENV ?? 'development') === 'production',
  port: Number.isNaN(port) ? 5000 : port,
  clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
  mongodbUri: process.env.MONGODB_URI?.trim() ?? '',
  jwtSecret: process.env.JWT_SECRET?.trim() ?? '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN?.trim() || '7d',
  bcryptSaltRounds,
});
