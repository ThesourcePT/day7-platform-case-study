export const states = [
  { id: "qualified", label: "Qualified", owner: "Commercial", tone: "blue" },
  { id: "proposal", label: "Proposal", owner: "Commercial", tone: "violet" },
  { id: "accepted", label: "Accepted", owner: "Operations", tone: "amber" },
  { id: "onboarding", label: "Onboarding", owner: "Operations", tone: "orange" },
  { id: "production", label: "Production", owner: "Operations", tone: "cyan" },
  { id: "active", label: "Active", owner: "Billing", tone: "green" }
];

export const transitions = {
  qualified: ["proposal"],
  proposal: ["accepted"],
  accepted: ["onboarding"],
  onboarding: ["production"],
  production: ["active"],
  active: []
};

export const contexts = [
  { name: "Commercial", responsibility: "Qualification, proposal and explicit acceptance", color: "#7c9cff" },
  { name: "Operations", responsibility: "Onboarding, assets, delivery and quality gates", color: "#ffb45c" },
  { name: "Billing", responsibility: "Cycles, documents and payment projection", color: "#4adea3" }
];

export function createDemoProcess() {
  return {
    id: "DEMO-2042",
    customer: "Aurora Bakery",
    state: "qualified",
    version: 1,
    events: [{ type: "ProcessQualified", context: "Commercial", at: "09:00", detail: "Synthetic lead passed demo criteria" }]
  };
}

export function advanceProcess(process, target, at = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })) {
  if (!transitions[process.state]?.includes(target)) {
    throw new Error(`Invalid transition: ${process.state} -> ${target}`);
  }
  const state = states.find((item) => item.id === target);
  return {
    ...process,
    state: target,
    version: process.version + 1,
    events: [...process.events, {
      type: `Process${state.label.replaceAll(" ", "")}`,
      context: state.owner,
      at,
      detail: `Demo transition validated at aggregate version ${process.version + 1}`
    }]
  };
}
