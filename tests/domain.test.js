import test from "node:test";
import assert from "node:assert/strict";
import { createDemoProcess, advanceProcess } from "../domain.js";

test("advances only through declared lifecycle transitions", () => {
  const qualified = createDemoProcess();
  const proposal = advanceProcess(qualified, "proposal", "10:00");
  assert.equal(proposal.state, "proposal");
  assert.equal(proposal.version, 2);
  assert.equal(proposal.events.at(-1).context, "Commercial");
});

test("rejects skipped states", () => {
  assert.throws(() => advanceProcess(createDemoProcess(), "active"), /Invalid transition/);
});
