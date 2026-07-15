import { states, transitions, contexts, createDemoProcess, advanceProcess } from "./domain.js";

let process = createDemoProcess();

const stateName = (id) => states.find((item) => item.id === id)?.label ?? id;

function render() {
  document.querySelector("#process-id").textContent = process.id;
  document.querySelector("#customer").textContent = process.customer;
  document.querySelector("#version").textContent = `v${process.version}`;
  document.querySelector("#current-state").textContent = stateName(process.state);
  document.querySelector("#event-count").textContent = process.events.length;
  document.querySelector("#completion").textContent = `${Math.round(((states.findIndex((s) => s.id === process.state) + 1) / states.length) * 100)}%`;

  document.querySelector("#contexts").innerHTML = contexts.map((context) => `
    <article class="context-card" style="--accent:${context.color}">
      <span>${context.name}</span><p>${context.responsibility}</p>
    </article>`).join("");

  document.querySelector("#state-track").innerHTML = states.map((state, index) => {
    const current = state.id === process.state;
    const complete = index < states.findIndex((item) => item.id === process.state);
    return `<div class="state ${current ? "current" : ""} ${complete ? "complete" : ""}">
      <i></i><strong>${state.label}</strong><small>${state.owner}</small>
    </div>`;
  }).join("");

  const next = transitions[process.state][0];
  const button = document.querySelector("#advance");
  button.disabled = !next;
  button.textContent = next ? `Advance to ${stateName(next)}` : "Lifecycle complete";
  button.onclick = () => { process = advanceProcess(process, next); render(); };

  document.querySelector("#events").innerHTML = [...process.events].reverse().map((event) => `
    <li><time>${event.at}</time><div><strong>${event.type}</strong><span>${event.context}</span><p>${event.detail}</p></div></li>`).join("");
}

document.querySelector("#reset").addEventListener("click", () => { process = createDemoProcess(); render(); });
render();
