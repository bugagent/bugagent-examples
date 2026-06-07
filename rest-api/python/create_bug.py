"""
bugAgent REST API — Create a bug report (Python)

Usage:
    BUGAGENT_API_KEY=ba_live_xxx python create_bug.py

Docs: https://bugagent.com/api-reference
"""

import os
import json
import urllib.request
import urllib.error

API_BASE = "https://mcp.bugagent.com"
API_KEY = os.environ.get("BUGAGENT_API_KEY")

if not API_KEY:
    raise SystemExit("Set BUGAGENT_API_KEY environment variable")


def create_bug_report(report: dict) -> dict:
    url = f"{API_BASE}/api/bugs"
    data = json.dumps(report).encode()

    req = urllib.request.Request(
        url,
        data=data,
        headers={
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req) as response:
            return json.loads(response.read())
    except urllib.error.HTTPError as e:
        body = e.read().decode()
        raise RuntimeError(f"{e.code}: {body}") from e


# Example: create a bug report programmatically from a CI failure
report = {
    "title": "Login page — form submission fails on Safari 17",
    "description": (
        "## Summary\n"
        "The login form does not submit when using Safari 17 on macOS Sonoma. "
        "The submit button becomes unresponsive after the first failed attempt.\n\n"
        "## Steps to Reproduce\n"
        "1. Open the login page in Safari 17\n"
        "2. Enter incorrect credentials and click Sign In\n"
        "3. Observe error message\n"
        "4. Enter correct credentials and click Sign In again\n"
        "5. Nothing happens — button is frozen\n\n"
        "## Expected\n"
        "User is authenticated and redirected to /dashboard\n\n"
        "## Actual\n"
        "Button is unresponsive. Page refresh required to attempt login again."
    ),
    "severity": "s2",
    "type": "compatibility",
    "environment": {
        "browser": "Safari 17.0",
        "os": "macOS 14 Sonoma",
        "url": "https://app.bugagent.com/login",
    },
}

bug = create_bug_report(report)
print(f"Bug created: {bug['shortId']}")
print(f"URL: https://app.bugagent.com/dashboard/reports/{bug['id']}")
