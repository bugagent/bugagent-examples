# bugagent-examples

> Code examples for integrating with the bugAgent REST API, webhooks, and MCP server.

## Contents

| Folder | Description |
|--------|-------------|
| [`rest-api/node/`](./rest-api/node/) | Node.js REST API examples |
| [`rest-api/python/`](./rest-api/python/) | Python REST API examples |
| [`mcp/`](./mcp/) | MCP usage examples and prompts |
| [`github-actions/`](./github-actions/) | GitHub Actions workflow examples |

## Prerequisites

- A bugAgent account → [app.bugagent.com](https://app.bugagent.com)
- An API key → **Settings → API Keys → Generate**
- For Node examples: Node.js 18+
- For Python examples: Python 3.9+

## Base URL

```
https://mcp.bugagent.com
```

## Authentication

All API requests require a Bearer token:

```
Authorization: Bearer ba_live_your_key_here
```

---

## Links

- 📖 [API Reference](https://bugagent.com/api-reference)
- 🔧 [MCP Quickstart](https://github.com/bugagent/bugagent-mcp-quickstart)
- 💬 [Discord Community](https://discord.com/invite/aZCUknpbU)
