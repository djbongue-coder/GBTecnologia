// GB API Entry Point
// Cloudflare Workers entry point

import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { prettyJSON } from 'hono/pretty-json';

// Import routes
import { authRoutes } from './routes/auth';
import { schoolRoutes } from './routes/schools';
import { studentRoutes } from './routes/students';
import { licenseRoutes } from './routes/license';

// Create Hono app
const app = new Hono();

// Middleware
app.use('*', logger());
app.use('*', cors());
app.use('*', prettyJSON());

// Health check
app.get('/', (c) => {
  return c.json({
    success: true,
    message: 'GB-Gestão Escolar API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

app.get('/health', (c) => {
  return c.json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

// Mount routes
app.route('/api/v1/auth', authRoutes);
app.route('/api/v1/schools', schoolRoutes);
app.route('/api/v1/students', studentRoutes);
app.route('/api/v1/license', licenseRoutes);

// 404 handler
app.notFound((c) => {
  return c.json(
    {
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: 'Endpoint not found',
      },
    },
    404
  );
});

// Error handler
app.onError((err, c) => {
  console.error('API Error:', err);
  return c.json(
    {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: err.message || 'Internal server error',
      },
    },
    500
  );
});

export default app;

export const config = {
  runtime: 'edge',
};
