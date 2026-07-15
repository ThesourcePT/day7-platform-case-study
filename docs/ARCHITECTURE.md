# Architecture

The demo models a modular monolith with three explicit bounded contexts. A
single process aggregate validates transitions and emits immutable domain
events. The browser projects those events into a timeline and operational
metrics; it never mutates read models directly.

```text
Commercial ──ProcessAccepted──> Operations ──ServiceActivated──> Billing
     │                                │                              │
     └──────────── append-only domain event stream ─────────────────┘
                                      │
                               Read-model projection
```

The operational implementation, integrations, data model, deployment topology
and business rules are intentionally absent.
