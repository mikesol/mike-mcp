# Mike MCP

An MCP server where you can ask Mike questions from Claude Code. Mike answers from a dashboard.

## Architecture

```
┌─────────────────────┐     ┌──────────────────────────────────────┐
│   Claude Code       │     │       Cloudflare Workers             │
│   (/mike skill)     │────▶│  ┌─────────────────────────────────┐ │
└─────────────────────┘     │  │  Hono App (mikemcp.dev)         │ │
                            │  │  ├── /mcp (MCP endpoint)        │ │
                            │  │  ├── /admin (dashboard)         │ │
                            │  │  ├── /api/* (REST endpoints)    │ │
                            │  │  └── / (landing page)           │ │
                            │  └─────────────────────────────────┘ │
                            │              │                       │
                            │     ┌────────┴────────┐              │
                            │     │      D1         │              │
                            │     │   (messages)    │              │
                            │     └─────────────────┘              │
                            └──────────────────────────────────────┘
```

## Project Structure

```
mike-mcp/
├── worker/                 # Cloudflare Worker
│   ├── src/
│   │   ├── index.ts       # Hono app entry
│   │   ├── mcp.ts         # MCP protocol handler
│   │   ├── routes/
│   │   │   ├── admin.ts   # Admin dashboard
│   │   │   └── api.ts     # REST API
│   │   └── views/
│   │       └── landing.ts # Landing page HTML
│   ├── schema.sql         # D1 database schema
│   ├── wrangler.toml      # Cloudflare config
│   └── package.json
├── plugin/                 # Claude Code Plugin
│   ├── .claude-plugin/
│   │   ├── plugin.json
│   │   └── marketplace.json
│   ├── commands/
│   │   └── mike.md        # /mike slash command
│   ├── .mcp.json          # MCP server config
│   └── README.md
└── README.md
```

## Setup

### 1. Create D1 Database

```bash
cd worker
wrangler d1 create mike-mcp-db
```

Copy the database ID and update `wrangler.toml`.

### 2. Initialize Database

```bash
# Local development
npm run db:init

# Production
npm run db:init:remote
```

### 3. Install Dependencies

```bash
cd worker
npm install
```

### 4. Local Development

```bash
npm run dev
```

### 5. Deploy

```bash
npm run deploy
```

### 6. Configure Domain

In Cloudflare Dashboard:
1. Add your custom domain (mikemcp.dev)
2. Configure the route in Workers

### 7. Secure Admin Dashboard

In Cloudflare Zero Trust Dashboard:
1. Create an Access Application for `/admin/*`
2. Configure authentication (email, SSO, etc.)

## API Endpoints

### MCP Endpoint
- `POST /mcp` - MCP JSON-RPC endpoint

### REST API
- `GET /api/check/:id` - Check message status (for polling)
- `GET /api/messages` - List messages (admin)
- `POST /api/messages/:id/answer` - Answer a message (admin)
- `DELETE /api/messages/:id` - Delete a message (admin)

### Pages
- `GET /` - Landing page
- `GET /admin` - Admin dashboard
- `GET /health` - Health check

## MCP Tools

### ask_mike

Ask Mike a question directly.

**Input:**
```json
{
  "question": "What's your favorite programming language?"
}
```

**Output:**
```json
{
  "message_id": "abc123",
  "status": "pending",
  "check_url": "https://mikemcp.dev/api/check/abc123"
}
```

## Usage

From Claude Code:

```
/mike Why is the sky blue?
```

Claude will:
1. Send your question to Mike
2. If Mike is offline, poll periodically (up to 10 minutes)
3. Return Mike's answer when available

## Tech Stack

- **Runtime**: Cloudflare Workers
- **Framework**: Hono
- **Database**: Cloudflare D1 (SQLite)
- **Auth**: Cloudflare Access (Zero Trust)

All within Cloudflare's free tier!

## License

MIT
