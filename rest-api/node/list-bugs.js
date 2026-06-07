/**
 * bugAgent REST API — List and filter bug reports (Node.js)
 *
 * Usage:
 *   BUGAGENT_API_KEY=ba_live_xxx node list-bugs.js
 *
 * Docs: https://bugagent.com/api-reference
 */

const API_BASE = 'https://mcp.bugagent.com';
const API_KEY = process.env.BUGAGENT_API_KEY;

if (!API_KEY) {
  console.error('Set BUGAGENT_API_KEY environment variable');
  process.exit(1);
}

async function listBugs(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const url = `${API_BASE}/api/bugs${qs ? '?' + qs : ''}`;

  const res = await fetch(url, {
    headers: { 'Authorization': `Bearer ${API_KEY}` },
  });

  if (!res.ok) throw new Error(`${res.status}: ${res.statusText}`);
  return res.json();
}

async function main() {
  // List all open critical and blocker bugs
  const critical = await listBugs({ severity: 's1,s2', status: 'confirmed,in-progress' });
  console.log(`Open S1/S2 bugs: ${critical.total}`);
  critical.bugs.forEach((b) => {
    console.log(`  [${b.shortId}] ${b.severity.toUpperCase()} — ${b.title}`);
  });

  console.log();

  // List recently created bugs (last 7 days)
  const recent = await listBugs({ limit: 10, sort: 'created_at:desc' });
  console.log(`Recent bugs:`);
  recent.bugs.forEach((b) => {
    const date = new Date(b.createdAt).toLocaleDateString();
    console.log(`  [${b.shortId}] ${date} — ${b.title} (${b.status})`);
  });
}

main().catch(console.error);
