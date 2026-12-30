import { getDatabaseStatus } from '../config/db.js';
import { env } from '../config/env.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getHealthStatus = asyncHandler(async (_req, res) => {
  const payload = {
    service: 'eventra-server',
    environment: env.nodeEnv,
    database: getDatabaseStatus(),
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  };

  res.status(200).json(new ApiResponse(200, 'Eventra API is running', payload));
});
