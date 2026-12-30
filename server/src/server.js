import http from 'node:http';
import app from './app.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { API_PREFIX } from './constants/index.js';

let server;
let isShuttingDown = false;

const shutdown = async (signal, exitCode = 0) => {
  if (isShuttingDown) {
    return;
  }
  isShuttingDown = true;

  console.log(`\n[server] Received ${signal}. Shutting down gracefully...`);

  try {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
      console.log('[server] HTTP server closed');
    }

    await disconnectDatabase();
    process.exit(exitCode);
  } catch (error) {
    console.error('[server] Error during shutdown:', error);
    process.exit(1);
  }
};

const startServer = async () => {
  try {
    await connectDatabase();

    server = http.createServer(app);
    server.listen(env.port, () => {
      console.log(`[server] Eventra API listening on http://localhost:${env.port} (${env.nodeEnv})`);
      console.log(`[server] Health check: http://localhost:${env.port}${API_PREFIX}/health`);
    });
  } catch (error) {
    console.error('[server] Failed to start:', error.message);
    process.exit(1);
  }
};

process.on('SIGINT', () => shutdown('SIGINT', 0));
process.on('SIGTERM', () => shutdown('SIGTERM', 0));

process.on('unhandledRejection', (reason) => {
  console.error('[server] Unhandled promise rejection:', reason);
  shutdown('unhandledRejection', 1);
});

process.on('uncaughtException', (error) => {
  console.error('[server] Uncaught exception:', error);
  shutdown('uncaughtException', 1);
});

startServer();
