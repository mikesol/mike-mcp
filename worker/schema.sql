-- Mike MCP Database Schema
CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT,
  status TEXT DEFAULT 'pending',  -- pending, answered
  client_info TEXT,               -- who asked (optional metadata)
  created_at INTEGER NOT NULL,
  answered_at INTEGER
);

-- Index for efficient pending message queries
CREATE INDEX IF NOT EXISTS idx_messages_status ON messages(status);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at DESC);
