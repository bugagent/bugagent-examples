"""
bugAgent REST API — List bug reports (Python)

Usage:
    BUGAGENT_API_KEY=ba_live_xxx python list_bugs.py

Docs: https://bugagent.com/api-reference
"""

import os
import json
import urllib.request
import urllib.parse

API_BASE = "https://mcp.bugagent.com"
API_KEY = os.environ.get("BUGAGENT_API_KEY")

if not API_KEY:
    raise SystemExit("Set BUGAGENT_API_KEY environment variable")


def list_bugs(params: dict | None = None) -> dict:
    qs = urllib.parse.urlencode(params or {})
    url = f"{API_BASE}/api/bugs{'?' + qs if qs else ''}"

    req = urllib.request.Request(
        url,
        headers={"Authorization": f"Bearer {API_KEY}"},
    )

    with urllib.request.urlopen(req) as response:
        return json.loads(response.read())


# Print a summary of open critical bugs
result = list_bugs({"severity": "s1,s2", "status": "confirmed,in-progress"})

print(f"Open S1/S2 bugs: {result['total']}\n")
for bug in result["bugs"]:
    print(f"  [{bug['shortId']}] {bug['severity'].upper()} — {bug['title']} ({bug['status']})")
