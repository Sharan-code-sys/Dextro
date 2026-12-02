import process from 'node:process';
import { loadEnv } from './config/env.js';
import { createApp } from './app.js';

function startServer() {
  let env;
  try {
    env = loadEnv();
  } catch (err) {
    console.error(`[Startup Failed] ${err.message}`);
    process.exit(1);
  }

  const app = createApp(env);
  const httpServer = app.listen(env.port, () => {
    console.log(
      `DEXTRO API server running on http://localhost:${env.port} (${env.nodeEnv} mode)`
    );
  });

  httpServer.on('error', (err) => {
    console.error(`[Server Error] Failed to bind port ${env.port}: ${err.message}`);
    process.exit(1);
  });

  const shutdown = (signal) => {
    console.log(`Received ${signal}. Closing DEXTRO API server...`);
    httpServer.close(() => {
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

startServer();
