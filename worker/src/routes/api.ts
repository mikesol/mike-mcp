import { Hono } from 'hono';

type Bindings = {
  DB: D1Database;
};

interface Message {
  id: string;
  question: string;
  answer: string | null;
  status: string;
  client_info: string | null;
  created_at: number;
  answered_at: number | null;
}

const api = new Hono<{ Bindings: Bindings }>();

// Check message status (for polling)
api.get('/check/:id', async (c) => {
  const id = c.req.param('id');

  const message = await c.env.DB.prepare(
    'SELECT id, question, answer, status, created_at, answered_at FROM messages WHERE id = ?'
  )
    .bind(id)
    .first<Message>();

  if (!message) {
    return c.json({ error: 'Message not found' }, 404);
  }

  return c.json({
    message_id: message.id,
    status: message.status,
    answer: message.answer,
    created_at: message.created_at,
    answered_at: message.answered_at,
  });
});

// List pending messages (for admin)
api.get('/messages', async (c) => {
  const status = c.req.query('status') || 'pending';

  const messages = await c.env.DB.prepare(
    'SELECT id, question, answer, status, client_info, created_at, answered_at FROM messages WHERE status = ? ORDER BY created_at DESC LIMIT 100'
  )
    .bind(status)
    .all<Message>();

  return c.json({ messages: messages.results });
});

// List all messages (for admin)
api.get('/messages/all', async (c) => {
  const messages = await c.env.DB.prepare(
    'SELECT id, question, answer, status, client_info, created_at, answered_at FROM messages ORDER BY created_at DESC LIMIT 100'
  ).all<Message>();

  return c.json({ messages: messages.results });
});

// Answer a message (admin only)
api.post('/messages/:id/answer', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json<{ answer: string }>();

  if (!body.answer) {
    return c.json({ error: 'Answer is required' }, 400);
  }

  const message = await c.env.DB.prepare('SELECT id FROM messages WHERE id = ?')
    .bind(id)
    .first<Message>();

  if (!message) {
    return c.json({ error: 'Message not found' }, 404);
  }

  await c.env.DB.prepare(
    'UPDATE messages SET answer = ?, status = ?, answered_at = ? WHERE id = ?'
  )
    .bind(body.answer, 'answered', Date.now(), id)
    .run();

  return c.json({ success: true });
});

// Delete a message (admin only)
api.delete('/messages/:id', async (c) => {
  const id = c.req.param('id');

  await c.env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(id).run();

  return c.json({ success: true });
});

export default api;
