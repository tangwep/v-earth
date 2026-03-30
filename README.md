# V-earth — Kathmandu 2D Spatial World (MVP)

## Overview

**V-earth** is a real-time, map-based 2D spatial multiplayer engine for Kathmandu. Users appear as live entities on the map, move based on GPS, and interact inside geographic zones.

This MVP serves as the **foundation engine** for future modules, including games, jobs, services, and eventually a 3D world.

---

## Vision

* Build a persistent, city-scale digital layer of Kathmandu.
* Enable real-time spatial multiplayer interaction.
* Provide a reusable engine for future 3D expansion.
* Launch early monetization through mini-games and sponsored zones.

---

## Core Concept

* **City map divided into grid cells**
* **Users as live entities** (x, y coordinates)
* **Real-life movement updates map position**
* **Zone-based interactions** (chat rooms, mini-games)
* Persistent world state managed by a central spatial server
* **Simulation server architecture** for scalability

---

## Features (MVP)

| Feature                 | Included      |
| ----------------------- | ------------- |
| Kathmandu map grid      | ✅ Yes         |
| Live GPS → map position | ✅ Yes         |
| Nearby users visibility | ✅ Yes         |
| Zone detection          | ✅ Yes         |
| Zone chat               | ✅ Yes         |
| One simple mini-game    | ✅ Yes         |
| Profiles, economy, jobs | ❌ No (future) |
| 3D graphics             | ❌ No (future) |

---

## User Flow (v1)

1. User opens the app → sees Kathmandu map.
2. GPS places their dot on the map.
3. Nearby users appear in real-time.
4. Walking in real life moves the dot.
5. Entering a zone opens:

   * Local chat room, or
   * Simple tap mini-game

---

## System Architecture

### Backend (Spatial Engine)

* **Go**: Low-latency server
* **WebSockets**: Real-time position sync
* **Redis**: Live entity state
* **PostgreSQL**: Persistent storage

**Responsibilities:**

* Track all entities and movements
* Manage zones
* Broadcast nearby players
* Maintain world state

### Frontend (Mobile)

* **Flutter**: Cross-platform mobile client
* Map tile rendering
* GPS integration
* Real-time WebSocket connection
* Zone UI and mini-games

---

## Team Roles (MVP — 4 Members)

| Role              | Responsibility                                  |
| ----------------- | ----------------------------------------------- |
| Systems Lead      | Spatial server, entity logic, architecture (Go) |
| Backend Engineer  | WebSockets, Redis sync, performance             |
| Mobile Engineer   | Flutter map, GPS, socket client                 |
| App/Game Engineer | Zones, chat UI, mini-game logic                 |

---

## Development Timeline (6 Months)

| Month | Deliverable                                 |
| ----- | ------------------------------------------- |
| 1     | Map tiles + GPS integration                 |
| 2     | WebSocket server, real-time user visibility |
| 3     | Zone detection + chat rooms                 |
| 4     | Mini-game inside zones                      |
| 5     | Testing with 50–100 users                   |
| 6     | Public launch (Kathmandu only)              |

---

## Early Monetization

* Entry fee for mini-games in zones
* Sponsored zones (cafés, colleges, venues)
* Cosmetic avatar upgrades

Purpose: validate user density and willingness to pay.

---

## Why This Project Matters

* Establishes **core spatial systems**: indexing, grid management, real-time sync
* Provides **entity management at scale**
* Lays the foundation for future **3D world expansion**

---

## Definition of Success (MVP)

* 500+ active users in Kathmandu
* Stable real-time experience
* Users naturally gathering in zones
* First revenue from games or sponsors

---

## One-Line Summary

> A real-time 2D spatial multiplayer engine mapped to Kathmandu, forming the foundation for a future city-scale digital world.

---

## Repo Structure (Suggested)

```
v-earth/
│
├── backend/           # Go spatial engine, WebSocket server
├── mobile/            # Flutter client
├── docs/              # Design docs, API spec, user flow
├── mini-games/        # Mini-game logic/templates
├── scripts/           # Utilities, deployment scripts
├── python-ai/         # Optional Python AI module
└── README.md
```

---

## Docker Setup (Recommended)

V-Earth uses Docker for the **Go backend** and optional **Python AI module**. Other components like Flutter and scripts run locally. This ensures consistent environments and simplifies team collaboration.

### Prerequisites

* Install [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/).

### Build & Run

```bash
docker-compose up --build
```

* Go backend → port `8080`
* Python AI (optional) → port `5000`
* Redis/PostgreSQL → default ports if included

**Notes:**

* Backend and AI run in containers to isolate dependencies.
* Flutter client and scripts run directly on developer machines.

---

## Collaboration Workflow

1. **Feature Branches:** Each teammate works on a separate branch.

   ```bash
   git checkout -b feature-x
   ```
2. **Pull Requests (PRs):** All changes must go through a PR to `main`.
3. **Review & Merge:** PRs are reviewed and approved before merging.
4. **Protected Main Branch:** No direct pushes; ensures stability.
5. **Contribution Tracking:** Commits via PRs are linked to each teammate’s GitHub profile.

---

## Adding AI / Python Modules

* Python modules can be added in `python-ai/`
* Go backend communicates via **HTTP or gRPC**
* This allows AI or analytics without changing the core Go backend

---

## Notes

* Docker is lightweight and reproducible; suitable even for normal laptops.
* Only backend and Python modules need containers initially.
* Main branch updates **only via PR → review → merge**, keeping history safe and linear.

---