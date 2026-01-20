---
description: Ask Mike a question
allowed-tools: [mcp__mike__ask_mike, Task]
---

## Your Task

The user wants to ask Mike a question. Use the `ask_mike` MCP tool to submit their question.

After calling the tool:

1. Parse the response JSON to get the `message_id`, `status`, and `check_url`

2. If the status is "pending":
   - Tell the user: "Your question has been sent to Mike. He's not available right now, but I'll check back until he responds."
   - Launch a background Task agent to poll for Mike's response. The agent should:
     - Poll the check_url every 10 seconds
     - Continue until status changes to "answered" or 10 minutes have elapsed
     - When answered, report back Mike's response to the user

3. If the status is "answered":
   - Return Mike's answer to the user directly

## Background Polling Task Prompt

When launching the background task, use this prompt:

```
Poll https://mikemcp.dev/api/check/{message_id} every 10 seconds.
When the response status is "answered", return the answer field.
Stop after 60 attempts (10 minutes) if still pending.
Use WebFetch with prompt "Return the JSON response" to check the endpoint.
```

## Example Flow

User: /mike What's your favorite color?

1. Call ask_mike with question "What's your favorite color?"
2. Get response: {"message_id": "abc123", "status": "pending", "check_url": "..."}
3. Tell user their question was sent and you'll notify them when Mike responds
4. Launch background polling task
5. When Mike answers, the task reports back with his response
