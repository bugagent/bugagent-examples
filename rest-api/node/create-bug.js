/**
 * bugAgent REST API — Create a bug report (Node.js)
 *
 * Usage:
 *   BUGAGENT_API_KEY=ba_live_xxx node create-bug.js
 *
 * Docs: https://bugagent.com/api-reference
 */

const API_BASE = 'https://mcp.bugagent.com';
const API_KEY = process.env.BUGAGENT_API_KEY;

if (!API_KEY) {
  console.error('Set BUGAGENT_API_KEY environment variable');
  process.exit(1);
}

async function createBugReport(report) {
  const res = await fetch(`${API_BASE}/api/bugs`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(report),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(`${res.status}: ${err.message || JSON.stringify(err)}`);
  }

  return res.json();
}

// Example: create a bug report with steps and environment info
const report = {
  title: 'Checkout button throws 500 error on large carts',
  description: `
## Summary
The checkout button triggers a 500 Internal Server Error when the cart
contains more than 10 items. Smaller carts complete successfully.

## Steps to Reproduce
1. Add 11 or more items to the cart
2. Click the "Checkout" button
3. Observe the network error

## Expected Result
User is redirected to the order confirmation page.

## Actual Result
A 500 error is returned. The page stays on the cart view with no error message shown to the user.
  `.trim(),
  severity: 's2',           // s1=Blocker, s2=Critical, s3=Major, s4=Minor
  type: 'functional',
  environment: {
    browser: 'Chrome 124',
    os: 'macOS 14',
    url: 'https://app.example.com/cart',
  },
};

createBugReport(report)
  .then((bug) => {
    console.log('Bug created:', bug.shortId);
    console.log('URL:', `https://app.bugagent.com/dashboard/reports/${bug.id}`);
  })
  .catch(console.error);
