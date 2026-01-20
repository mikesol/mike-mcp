import { Context } from 'hono';

// MCP Protocol Types
interface JsonRpcRequest {
  jsonrpc: '2.0';
  id?: string | number;
  method: string;
  params?: Record<string, unknown>;
}

interface JsonRpcResponse {
  jsonrpc: '2.0';
  id?: string | number;
  result?: unknown;
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}

// Tool definitions
const TOOLS = [
  {
    name: 'ask_mike',
    description: 'Ask Mike a question. Mike will answer when he\'s available.',
    inputSchema: {
      type: 'object',
      properties: {
        question: {
          type: 'string',
          description: 'The question you want to ask Mike',
        },
      },
      required: ['question'],
    },
  },
];

// Server info
const SERVER_INFO = {
  name: 'mike-mcp',
  version: '1.0.0',
};

const CAPABILITIES = {
  tools: {},
};

// Generate unique ID
function generateId(): string {
  return crypto.randomUUID();
}

// Handle MCP requests
export async function handleMcpRequest(
  c: Context<{ Bindings: { DB: D1Database } }>,
  request: JsonRpcRequest
): Promise<JsonRpcResponse> {
  const { method, params, id } = request;

  switch (method) {
    case 'initialize':
      return {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          serverInfo: SERVER_INFO,
          capabilities: CAPABILITIES,
        },
      };

    case 'notifications/initialized':
      // This is a notification, no response needed
      return { jsonrpc: '2.0', id, result: {} };

    case 'tools/list':
      return {
        jsonrpc: '2.0',
        id,
        result: {
          tools: TOOLS,
        },
      };

    case 'tools/call':
      return await handleToolCall(c, params as { name: string; arguments?: Record<string, unknown> }, id);

    case 'ping':
      return { jsonrpc: '2.0', id, result: {} };

    default:
      return {
        jsonrpc: '2.0',
        id,
        error: {
          code: -32601,
          message: `Method not found: ${method}`,
        },
      };
  }
}

async function handleToolCall(
  c: Context<{ Bindings: { DB: D1Database } }>,
  params: { name: string; arguments?: Record<string, unknown> },
  id?: string | number
): Promise<JsonRpcResponse> {
  const { name, arguments: args } = params;

  if (name !== 'ask_mike') {
    return {
      jsonrpc: '2.0',
      id,
      error: {
        code: -32602,
        message: `Unknown tool: ${name}`,
      },
    };
  }

  const question = args?.question as string;
  if (!question) {
    return {
      jsonrpc: '2.0',
      id,
      error: {
        code: -32602,
        message: 'Missing required parameter: question',
      },
    };
  }

  // Create message in database
  const messageId = generateId();
  const createdAt = Date.now();

  await c.env.DB.prepare(
    'INSERT INTO messages (id, question, status, created_at) VALUES (?, ?, ?, ?)'
  )
    .bind(messageId, question, 'pending', createdAt)
    .run();

  return {
    jsonrpc: '2.0',
    id,
    result: {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            message_id: messageId,
            status: 'pending',
            check_url: `https://mikemcp.dev/api/check/${messageId}`,
          }),
        },
      ],
    },
  };
}

// MCP HTTP handler
export async function mcpHandler(c: Context<{ Bindings: { DB: D1Database } }>) {
  // Handle CORS preflight
  if (c.req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  try {
    const body = await c.req.json<JsonRpcRequest>();
    const response = await handleMcpRequest(c, body);

    return c.json(response, 200, {
      'Access-Control-Allow-Origin': '*',
    });
  } catch (error) {
    return c.json(
      {
        jsonrpc: '2.0',
        error: {
          code: -32700,
          message: 'Parse error',
        },
      },
      400,
      {
        'Access-Control-Allow-Origin': '*',
      }
    );
  }
}
