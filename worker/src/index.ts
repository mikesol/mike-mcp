import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { mcpHandler } from './mcp';
import api from './routes/api';
import admin from './routes/admin';
import { landingHtml } from './views/landing';

type Bindings = {
  DB: D1Database;
};

const app = new Hono<{ Bindings: Bindings }>();

// CORS for API endpoints
app.use('/api/*', cors());

// Landing page
app.get('/', (c) => {
  return c.html(landingHtml);
});

// MCP endpoint
app.post('/mcp', mcpHandler);
app.options('/mcp', (c) => {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
});

// API routes
app.route('/api', api);

// Admin dashboard (protected by Cloudflare Access in production)
app.route('/admin', admin);

// Health check
app.get('/health', (c) => {
  return c.json({ status: 'ok', timestamp: Date.now() });
});

export default app;
