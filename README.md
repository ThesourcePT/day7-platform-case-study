# Day7 Platform Architecture Case Study

> [!IMPORTANT]
> **DEMO REPOSITORY:** This case study is a fictional reconstruction for
> portfolio purposes. It may contain limitations, errors, or features that are
> not 100% functional. It does not contain the private Day7 source code,
> customer data, production workflows, or infrastructure. For a legitimate
> access request to functional private repositories, contact
> [xavidsilva@gmail.com](mailto:xavidsilva@gmail.com).

An interactive architecture case study demonstrating bounded contexts,
explicit lifecycle transitions, domain events, auditability, and read-model
projection in a service-business platform.

## Run

```bash
npm test
python -m http.server 8080
```

Open `http://localhost:8080`. No database, credentials, or external services
are required; every customer and event is synthetic.

## Demonstrated concepts

- Modular-monolith boundaries between commercial, operational and billing domains.
- State-machine validation and explicit transition reasons.
- Append-only domain-event timeline and projected operational metrics.
- Failure-aware handoffs without exposing private business rules.
- ADRs, threat boundaries and a reproducible test suite.

MIT licensed. See [DEMO_NOTICE.md](DEMO_NOTICE.md).
