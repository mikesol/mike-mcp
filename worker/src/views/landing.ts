export const landingHtml = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mike MCP</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    :root {
      --color-white: #fafafa;
      --color-black: #12161d;
      --color-base-100: #f5f5f6;
      --color-base-200: #e5e5e7;
      --color-base-300: #d4d4d8;
      --color-base-400: #a1a1aa;
      --color-base-500: #71717a;
      --color-base-600: #52525b;
      --color-base-700: #3f3f46;
      --color-base-800: #27272a;
      --color-base-900: #18181b;
      --color-base-950: #0f0f12;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    html {
      font-feature-settings: "liga" 1, "calt" 1;
    }
    body {
      font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;
      background: var(--color-base-900);
      color: var(--color-white);
      min-height: 100svh;
      display: flex;
      flex-direction: column;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }
    main {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 3rem 2rem;
    }
    .wrapper {
      max-width: 42rem;
      margin: 0 auto;
      width: 100%;
    }
    .hero {
      margin-bottom: 4rem;
    }
    h1 {
      font-size: clamp(2.5rem, 8vw, 4rem);
      font-weight: 600;
      letter-spacing: -0.025em;
      line-height: 1.1;
      margin-bottom: 1rem;
    }
    .subtitle {
      font-size: 1.125rem;
      color: var(--color-base-400);
      max-width: 28rem;
    }
    .section {
      padding: 2rem 0;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
    .section-title {
      font-size: 0.75rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-base-500);
      margin-bottom: 1rem;
    }
    .section p {
      color: var(--color-base-400);
      font-size: 0.9375rem;
      line-height: 1.6;
    }
    .tabs {
      display: flex;
      gap: 0;
      margin-bottom: 1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .tab {
      padding: 0.5rem 1rem;
      font-size: 0.8125rem;
      color: var(--color-base-500);
      background: none;
      border: none;
      cursor: pointer;
      transition: color 0.2s;
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
    }
    .tab:hover {
      color: var(--color-base-300);
    }
    .tab.active {
      color: var(--color-white);
      border-bottom-color: var(--color-white);
    }
    .tab-content {
      display: none;
    }
    .tab-content.active {
      display: block;
    }
    .code-block {
      background: var(--color-base-950);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 0.5rem;
      padding: 1.25rem;
      font-family: 'SF Mono', Monaco, 'Cascadia Code', monospace;
      font-size: 0.8125rem;
      overflow-x: auto;
      color: var(--color-base-300);
      line-height: 1.6;
      white-space: pre;
    }
    .code-block .key {
      color: var(--color-base-400);
    }
    .code-block .string {
      color: var(--color-white);
    }
    code {
      background: var(--color-base-800);
      padding: 0.125rem 0.375rem;
      border-radius: 0.25rem;
      font-size: 0.8125rem;
      font-family: 'SF Mono', Monaco, 'Cascadia Code', monospace;
    }
    footer {
      padding: 2rem;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
    .footer-content {
      max-width: 42rem;
      margin: 0 auto;
      display: flex;
      gap: 1.5rem;
    }
    .footer-content a {
      color: var(--color-base-500);
      text-decoration: none;
      font-size: 0.875rem;
      transition: color 0.2s;
    }
    .footer-content a:hover {
      color: var(--color-white);
    }
  </style>
</head>
<body>
  <main>
    <div class="wrapper">
      <div class="hero">
        <h1>Mike MCP</h1>
        <p class="subtitle">Ask Mike questions from your favorite agent.</p>
      </div>

      <div class="section">
        <h2 class="section-title">Setup</h2>
        <div class="tabs">
          <button class="tab active" data-tab="claude-code">Claude Code</button>
          <button class="tab" data-tab="cursor">Cursor</button>
          <button class="tab" data-tab="vscode">VS Code</button>
          <button class="tab" data-tab="codex">Codex</button>
        </div>
        <div class="tab-content active" data-tab="claude-code">
          <p style="margin-bottom: 1rem; color: var(--color-base-400); font-size: 0.9375rem;">Add to <code>~/.claude/settings.json</code>:</p>
          <div class="code-block">{
  <span class="key">"mcpServers"</span>: {
    <span class="key">"mike"</span>: {
      <span class="key">"type"</span>: <span class="string">"http"</span>,
      <span class="key">"url"</span>: <span class="string">"https://mikemcp.dev/mcp"</span>
    }
  }
}</div>
        </div>
        <div class="tab-content" data-tab="cursor">
          <p style="margin-bottom: 1rem; color: var(--color-base-400); font-size: 0.9375rem;">Add to <code>~/.cursor/mcp.json</code>:</p>
          <div class="code-block">{
  <span class="key">"mcpServers"</span>: {
    <span class="key">"mike"</span>: {
      <span class="key">"type"</span>: <span class="string">"http"</span>,
      <span class="key">"url"</span>: <span class="string">"https://mikemcp.dev/mcp"</span>
    }
  }
}</div>
        </div>
        <div class="tab-content" data-tab="vscode">
          <p style="margin-bottom: 1rem; color: var(--color-base-400); font-size: 0.9375rem;">Add to VS Code settings (<code>Ctrl+Shift+P</code> → MCP: Edit Configuration):</p>
          <div class="code-block">{
  <span class="key">"mcpServers"</span>: {
    <span class="key">"mike"</span>: {
      <span class="key">"type"</span>: <span class="string">"http"</span>,
      <span class="key">"url"</span>: <span class="string">"https://mikemcp.dev/mcp"</span>
    }
  }
}</div>
        </div>
        <div class="tab-content" data-tab="codex">
          <p style="margin-bottom: 1rem; color: var(--color-base-400); font-size: 0.9375rem;">Add to <code>~/.codex/config.json</code>:</p>
          <div class="code-block">{
  <span class="key">"mcpServers"</span>: {
    <span class="key">"mike"</span>: {
      <span class="key">"type"</span>: <span class="string">"http"</span>,
      <span class="key">"url"</span>: <span class="string">"https://mikemcp.dev/mcp"</span>
    }
  }
}</div>
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">Usage</h2>
        <div class="code-block">Ask Mike what's the best way to learn Haskell.</div>
      </div>
    </div>
  </main>

  <footer>
    <div class="footer-content">
      <a href="https://github.com/mikesol/mike-mcp">GitHub</a>
    </div>
  </footer>

  <script>
    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const tabId = tab.dataset.tab;
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        document.querySelector('.tab-content[data-tab="' + tabId + '"]').classList.add('active');
      });
    });
  </script>
</body>
</html>`;
