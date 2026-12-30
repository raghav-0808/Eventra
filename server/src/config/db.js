import mongoose from 'mongoose';
import { env } from './env.js';

const READY_STATE_LABELS = Object.freeze({
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
});

export const getDatabaseStatus = () => {
  if (!env.mongodbUri) {
    return 'not_configured';
  }

  return READY_STATE_LABELS[mongoose.connection.readyState] ?? 'unknown';
};

export const connectDatabase = async () => {
  if (!env.mongodbUri) {
    const message =
      'MONGODB_URI is not set. Copy server/.env.example to server/.env and configure your connection string.';

    if (env.isProduction) {
      throw new Error(message);
    }

    console.warn(`[db] ${message}`);
    console.warn('[db] Continuing in development mode without a database connection.');
    return false;
  }

  mongoose.connection.on('connected', () => {
    console.log(`[db] MongoDB connected (${mongoose.connection.host}/${mongoose.connection.name})`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[db] MongoDB disconnected');
  });

  mongoose.connection.on('error', (error) => {
    console.error('[db] MongoDB connection error:', error.message);
  });

  await mongoose.connect(env.mongodbUri, {
    serverSelectionTimeoutMS: 5000,
    autoIndex: !env.isProduction,
  });

  return true;
};

export const disconnectDatabase = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
};
