import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

const normalizeError = (error) => {
  if (error instanceof ApiError) {
    return error;
  }

  if (error instanceof mongoose.Error.CastError) {
    return new ApiError(400, `Invalid ${error.path}: ${error.value}`);
  }

  if (error instanceof mongoose.Error.ValidationError) {
    const details = Object.values(error.errors).map((err) => ({
      field: err.path,
      message: err.message,
    }));
    return new ApiError(400, 'Validation failed', details);
  }

  if (error?.code === 11000) {
    const fields = Object.keys(error.keyPattern ?? {});
    const message =
      fields.length > 0
        ? `Duplicate value for field(s): ${fields.join(', ')}`
        : 'Duplicate resource conflict';
    return new ApiError(409, message);
  }

  if (error?.name === 'TokenExpiredError') {
    return new ApiError(401, 'Authentication token has expired.');
  }

  if (error?.name === 'JsonWebTokenError') {
    return new ApiError(401, 'Invalid authentication token.');
  }

  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return new ApiError(400, 'Malformed JSON request body');
  }

  const statusCode =
    Number.isInteger(error?.statusCode) && error.statusCode >= 400 && error.statusCode < 600
      ? error.statusCode
      : 500;

  return new ApiError(
    statusCode,
    statusCode === 500 && env.isProduction
      ? 'Internal server error'
      : error?.message || 'Internal server error'
  );
};

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, _req, res, _next) => {
  const normalizedError = normalizeError(err);

  if (!env.isProduction) {
    console.error(`[error] ${normalizedError.statusCode} ${normalizedError.message}`);
  } else if (normalizedError.statusCode >= 500) {
    console.error('[error]', err);
  }

  const responsePayload = {
    success: false,
    statusCode: normalizedError.statusCode,
    message: normalizedError.message,
  };

  if (normalizedError.details) {
    responsePayload.details = normalizedError.details;
  }

  if (!env.isProduction && err?.stack) {
    responsePayload.stack = err.stack;
  }

  res.status(normalizedError.statusCode).json(responsePayload);
};
