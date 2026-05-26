import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const readJson = (path) =>
  JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));

const user = readJson("../mock/user.json");
const wallet = readJson("../mock/mobile-wallet-state.json");
const transactions = readJson("../mock/transactions.json");

test("mock user and wallet state are linked synthetic data", () => {
  assert.equal(wallet.userId, user.id);
  assert.match(user.id, /^customer_demo_/);
  assert.equal(user.onboardingState, "complete");
  assert.equal(wallet.depositAddress.referenceOnly, true);
  assert.match(wallet.depositAddress.value, /^0x[A-Fa-f0-9]{40}$/);
});

test("wallet balances and simulation defaults are displayable", () => {
  assert.ok(Array.isArray(wallet.balances));
  assert.ok(wallet.balances.length >= 1);
  assert.ok(Number.parseFloat(wallet.balances[0].available) > 0);
  assert.equal(wallet.simulationDefaults.approvalState, "pending");
  assert.equal(wallet.simulationDefaults.riskState, "review");
});

test("transaction history uses known mock lifecycle states", () => {
  const statuses = new Set([
    "settled",
    "pending_approval",
    "simulated",
    "failed",
    "blocked"
  ]);
  const events = new Set([
    "customer.selected",
    "account.onboarding_completed",
    "wallet.created",
    "deposit.address_displayed",
    "payment.simulated",
    "payment.approval_pending",
    "payment.blocked",
    "support.recovery_available"
  ]);
  const forbiddenEvents = new Set([
    ["audit", "event_recorded"].join("."),
    ["ledger", "entry_created"].join("."),
    ["reconciliation", "entry_created"].join(".")
  ]);

  assert.ok(transactions.length >= 3);
  for (const transaction of transactions) {
    assert.ok(statuses.has(transaction.status), transaction.status);
    assert.ok(events.has(transaction.event), transaction.event);
    assert.equal(forbiddenEvents.has(transaction.event), false, transaction.event);
    assert.match(transaction.reference, /^SBK-SBX-/);
  }
});
