# bugAgent MCP — Example Session

Once bugAgent is connected as an MCP server (see [mcp-quickstart](https://github.com/bugagent/bugagent-mcp-quickstart)), you can manage your entire QA workflow through natural language.

---

## Bug Reporting

**Create a bug from a description:**
```
Create a bug report: the password reset email is not arriving for Gmail addresses.
Severity: critical. Steps: enter Gmail on /forgot-password, click Send, wait 10 minutes — no email.
```

**Capture a bug from a stack trace:**
```
Create a bug report from this stack trace and assign severity automatically:

TypeError: Cannot read properties of undefined (reading 'userId')
    at CartService.checkout (cart.service.ts:142)
    at POST /api/checkout (checkout.controller.ts:38)
```

**Triage existing bugs:**
```
Show me all unassigned S1 and S2 bugs, oldest first
```

```
Assign TEST-234 to me and set status to in-progress
```

---

## Test Cases

**Create test cases from a feature spec:**
```
Create test cases for the password reset flow:
- Happy path: valid email receives reset link
- Error: unregistered email shows appropriate message  
- Error: expired link shows re-send option
- Security: reset link can only be used once
```

**Review a test run:**
```
Show me the results of the latest test run — which cases failed?
```

```
Create a bug report for each failing test case in run TEST-RUN-89
```

---

## Automation

**Run a test suite:**
```
Run the smoke test suite against the staging environment
```

**Create a Playwright script:**
```
Write a Playwright script that:
1. Logs in as a test user
2. Navigates to /settings/profile
3. Updates the display name to "Test User Updated"
4. Saves and verifies the change persisted after refresh
```

**Check automation health:**
```
Show me the last 10 automation runs — highlight any that failed 2+ times in a row
```

---

## Analytics & Reporting

**Quality metrics:**
```
What's our quality score trend over the last 30 days?
```

```
Which test suite has the most failures this week?
```

**Sprint summary:**
```
Give me a bug summary for this sprint: total opened, closed, still open by severity
```

---

## Exploratory Testing

**Start an AI-driven exploration:**
```
Start an exploratory test session on https://app.example.com/checkout
Focus on edge cases: empty states, network errors, and concurrent submissions
```

---

## Tips

- bugAgent MCP tools accept natural language — you don't need to use exact field names
- You can chain operations: "Find all open S2 bugs and create a test run covering their affected areas"
- Severity uses s1 (Blocker) / s2 (Critical) / s3 (Major) / s4 (Minor)

Full tool list → [bugagent.com/mcp](https://bugagent.com/mcp)
