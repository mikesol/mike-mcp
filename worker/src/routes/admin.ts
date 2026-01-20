import { Hono } from 'hono';

const admin = new Hono();

const adminHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mike MCP - Admin Dashboard</title>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0a0a0a;
      color: #e5e5e5;
      min-height: 100vh;
      padding: 2rem;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
    }
    h1 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
      color: #fff;
    }
    .subtitle {
      color: #888;
      margin-bottom: 2rem;
      font-size: 0.875rem;
    }
    .tabs {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.5rem;
      border-bottom: 1px solid #333;
      padding-bottom: 0.5rem;
    }
    .tab {
      background: none;
      border: none;
      color: #888;
      cursor: pointer;
      font-size: 0.875rem;
      padding: 0.5rem 0;
    }
    .tab.active {
      color: #fff;
      border-bottom: 2px solid #3b82f6;
    }
    .message-card {
      background: #161616;
      border: 1px solid #333;
      border-radius: 8px;
      padding: 1.25rem;
      margin-bottom: 1rem;
    }
    .message-card.answered {
      opacity: 0.7;
    }
    .question {
      font-size: 1rem;
      margin-bottom: 0.75rem;
      line-height: 1.5;
    }
    .meta {
      font-size: 0.75rem;
      color: #666;
      margin-bottom: 1rem;
    }
    .answer-form {
      display: flex;
      gap: 0.5rem;
    }
    .answer-input {
      flex: 1;
      background: #0a0a0a;
      border: 1px solid #333;
      border-radius: 6px;
      color: #e5e5e5;
      padding: 0.75rem;
      font-size: 0.875rem;
      resize: vertical;
      min-height: 80px;
    }
    .answer-input:focus {
      outline: none;
      border-color: #3b82f6;
    }
    .btn {
      background: #3b82f6;
      border: none;
      border-radius: 6px;
      color: #fff;
      cursor: pointer;
      font-size: 0.875rem;
      padding: 0.75rem 1.25rem;
      transition: background 0.2s;
    }
    .btn:hover {
      background: #2563eb;
    }
    .btn:disabled {
      background: #333;
      cursor: not-allowed;
    }
    .btn-danger {
      background: #dc2626;
    }
    .btn-danger:hover {
      background: #b91c1c;
    }
    .btn-small {
      padding: 0.5rem 0.75rem;
      font-size: 0.75rem;
    }
    .answer-display {
      background: #0f1f0f;
      border: 1px solid #166534;
      border-radius: 6px;
      padding: 0.75rem;
      margin-top: 0.75rem;
      font-size: 0.875rem;
    }
    .answer-label {
      color: #22c55e;
      font-size: 0.75rem;
      margin-bottom: 0.25rem;
    }
    .empty-state {
      text-align: center;
      padding: 3rem;
      color: #666;
    }
    .status-indicator {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      margin-right: 0.5rem;
    }
    .status-pending {
      background: #f59e0b;
    }
    .status-answered {
      background: #22c55e;
    }
    .refresh-info {
      font-size: 0.75rem;
      color: #666;
      margin-bottom: 1rem;
    }
    .actions {
      display: flex;
      gap: 0.5rem;
      margin-top: 0.75rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Mike MCP Admin</h1>
    <p class="subtitle">Answer questions</p>

    <div class="tabs">
      <button class="tab active" data-tab="pending">Pending</button>
      <button class="tab" data-tab="answered">Answered</button>
    </div>

    <p class="refresh-info">Auto-refreshes every 5 seconds</p>

    <div id="messages"></div>
  </div>

  <script>
    let currentTab = 'pending';
    let refreshInterval;

    function formatTime(timestamp) {
      const date = new Date(timestamp);
      return date.toLocaleString();
    }

    function timeAgo(timestamp) {
      const seconds = Math.floor((Date.now() - timestamp) / 1000);
      if (seconds < 60) return seconds + 's ago';
      const minutes = Math.floor(seconds / 60);
      if (minutes < 60) return minutes + 'm ago';
      const hours = Math.floor(minutes / 60);
      if (hours < 24) return hours + 'h ago';
      const days = Math.floor(hours / 24);
      return days + 'd ago';
    }

    async function loadMessages() {
      // Save any in-progress answers before refresh
      const savedAnswers = {};
      document.querySelectorAll('.answer-input').forEach(function(textarea) {
        if (textarea.value.trim()) {
          savedAnswers[textarea.id] = textarea.value;
        }
      });

      try {
        const endpoint = currentTab === 'pending'
          ? '/api/messages?status=pending'
          : '/api/messages?status=answered';

        const res = await fetch(endpoint);
        const data = await res.json();
        renderMessages(data.messages, savedAnswers);
      } catch (error) {
        console.error('Failed to load messages:', error);
      }
    }

    function renderMessages(messages, savedAnswers) {
      savedAnswers = savedAnswers || {};
      const container = document.getElementById('messages');

      if (messages.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>' +
          (currentTab === 'pending' ? 'No pending questions' : 'No answered questions yet') +
          '</p></div>';
        return;
      }

      container.innerHTML = messages.map(function(msg) {
        const escapedQuestion = escapeHtml(msg.question);
        const shortId = msg.id.slice(0, 8);

        if (msg.status === 'pending') {
          return '<div class="message-card pending">' +
            '<div class="question"><span class="status-indicator status-pending"></span>' + escapedQuestion + '</div>' +
            '<div class="meta">' + timeAgo(msg.created_at) + ' &middot; ID: ' + shortId + '...</div>' +
            '<div class="answer-form"><textarea class="answer-input" placeholder="Type your answer..." id="answer-' + msg.id + '"></textarea></div>' +
            '<div class="actions">' +
            '<button class="btn" onclick="submitAnswer(\\'' + msg.id + '\\')">Send Answer</button>' +
            '<button class="btn btn-danger btn-small" onclick="deleteMessage(\\'' + msg.id + '\\')">Delete</button>' +
            '</div></div>';
        } else {
          return '<div class="message-card answered">' +
            '<div class="question"><span class="status-indicator status-answered"></span>' + escapedQuestion + '</div>' +
            '<div class="meta">' + timeAgo(msg.created_at) + ' &middot; ID: ' + shortId + '...</div>' +
            '<div class="answer-display"><div class="answer-label">Your answer:</div>' + escapeHtml(msg.answer || '') + '</div>' +
            '<div class="meta" style="margin-top: 0.5rem;">Answered ' + timeAgo(msg.answered_at) + '</div>' +
            '</div>';
        }
      }).join('');

      // Restore any saved answers
      Object.keys(savedAnswers).forEach(function(id) {
        const textarea = document.getElementById(id);
        if (textarea) {
          textarea.value = savedAnswers[id];
        }
      });
    }

    function escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    async function submitAnswer(id) {
      const textarea = document.getElementById('answer-' + id);
      const answer = textarea.value.trim();

      if (!answer) {
        alert('Please enter an answer');
        return;
      }

      try {
        const res = await fetch('/api/messages/' + id + '/answer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answer: answer })
        });

        if (res.ok) {
          loadMessages();
        } else {
          alert('Failed to submit answer');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Failed to submit answer');
      }
    }

    async function deleteMessage(id) {
      if (!confirm('Are you sure you want to delete this question?')) {
        return;
      }

      try {
        const res = await fetch('/api/messages/' + id, {
          method: 'DELETE'
        });

        if (res.ok) {
          loadMessages();
        } else {
          alert('Failed to delete message');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Failed to delete message');
      }
    }

    // Tab switching
    document.querySelectorAll('.tab').forEach(function(tab) {
      tab.addEventListener('click', function() {
        document.querySelectorAll('.tab').forEach(function(t) { t.classList.remove('active'); });
        tab.classList.add('active');
        currentTab = tab.dataset.tab;
        loadMessages();
      });
    });

    // Initial load
    loadMessages();

    // Auto-refresh when tab is active
    function startRefresh() {
      refreshInterval = setInterval(function() {
        if (!document.hidden) {
          loadMessages();
        }
      }, 5000);
    }

    document.addEventListener('visibilitychange', function() {
      if (document.hidden) {
        clearInterval(refreshInterval);
      } else {
        loadMessages();
        startRefresh();
      }
    });

    startRefresh();
  </script>
</body>
</html>`;

admin.get('/', (c) => {
  return c.html(adminHtml);
});

export default admin;
