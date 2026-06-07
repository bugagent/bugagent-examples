/**
 * bugAgent REST API — Create a test case (Node.js)
 *
 * Usage:
 *   BUGAGENT_API_KEY=ba_live_xxx node create-test-case.js
 *
 * Docs: https://bugagent.com/api-reference
 */

const API_BASE = 'https://mcp.bugagent.com';
const API_KEY = process.env.BUGAGENT_API_KEY;

if (!API_KEY) {
  console.error('Set BUGAGENT_API_KEY environment variable');
  process.exit(1);
}

async function createTestCase(testCase) {
  const res = await fetch(`${API_BASE}/api/test-cases`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(testCase),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(`${res.status}: ${err.message || JSON.stringify(err)}`);
  }

  return res.json();
}

// Example: checkout flow test case with detailed steps
const testCase = {
  title: 'Checkout flow — standard purchase',
  description: 'Verify a logged-in user can complete a purchase from cart to confirmation.',
  priority: 'critical',
  status: 'active',
  steps: [
    { order: 1, action: 'Log in with a valid account', expected: 'Redirected to /dashboard' },
    { order: 2, action: 'Navigate to the product catalog', expected: 'Product grid renders' },
    { order: 3, action: 'Add 2 items to the cart', expected: 'Cart badge shows "2"' },
    { order: 4, action: 'Click the cart icon and review items', expected: 'Cart drawer shows correct items and prices' },
    { order: 5, action: 'Click "Checkout"', expected: 'Redirected to /checkout' },
    { order: 6, action: 'Fill in shipping and payment details', expected: 'Form validates without errors' },
    { order: 7, action: 'Click "Place Order"', expected: 'Redirected to /order-confirmation with order ID' },
    { order: 8, action: 'Check email inbox', expected: 'Order confirmation email received within 2 minutes' },
  ],
  tags: ['checkout', 'smoke', 'regression'],
};

createTestCase(testCase)
  .then((tc) => {
    console.log('Test case created:', tc.shortId);
    console.log('URL:', `https://app.bugagent.com/dashboard/test-cases/${tc.id}`);
  })
  .catch(console.error);
