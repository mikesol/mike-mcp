# Mike MCP Plugin for Claude Code

Ask Mike questions from Claude Code.

## Installation

1. Copy this plugin folder to your Claude Code plugins directory
2. The MCP server will be automatically configured via `.mcp.json`

## Usage

```
/mike What's the meaning of life?
```

Claude will send your question to Mike. If Mike isn't available, it will check back periodically until he answers.

## How it Works

1. Your question goes to Mike's queue
2. Mike sees it on his dashboard
3. Mike answers
4. Claude gives you the response
