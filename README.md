# Industrial Knowledge Intelligence — Unified Asset & Operations Brain

A multi-page web prototype for an AI platform that ingests heterogeneous industrial documents
(P&IDs, work orders, procedures, inspections, incidents, regulations) and makes their collective
intelligence **queryable, actionable and continuously updated at the point of need** — across roles
and devices.

> Frontend prototype only. Data is mocked in `src/data/` so the experience is fully interactive
> without a backend. It is structured to grow into a full-stack solution (the mock layer is the
> seam where real APIs/agents plug in).

## What's inside

- **Role-based login** — sign in as any end user (no personal names, purely roles):
  Field Technician / Operator, Maintenance Engineer, Reliability / Asset Engineer,
  Quality & Regulatory Officer, Safety / HSE Officer, Plant Manager, Knowledge / Document Admin.
  Navigation and pages are filtered by role.
- **Knowledge Copilot** — full-page RAG-style assistant **and** a floating chatbot widget
  (bottom-right, on every page) that answers with **citations + confidence + source agent**.
- **Agents** — one dedicated agent per problem area: Ingestion & Knowledge Graph, Expert Copilot,
  Maintenance & RCA, Quality & Compliance, Lessons Learned / Failure Intelligence.
- **Ontology Builder** — an interactive force-directed knowledge graph (the *relationship builder*)
  showing how every agent's output connects across assets, documents, failures and regulations.
  Click any node to inspect attributes and relationships.
- **Domain pages** — Overview KPIs, Document Intelligence, Maintenance & RCA, Compliance gaps,
  and Lessons Learned / Failure Intelligence.

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · React Router · Recharts · lucide-react.
(Architecture and UI patterns mirror the existing `Frontier-rebels` frontend.)

## Run it

```bash
cd Industry_document_viewer
npm install
npm run dev      # http://localhost:5174
```

```bash
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Project structure

```
src/
  components/     Layout, ChatbotWidget, OntologyGraph, PageHeader, Badges
  context/        AuthContext (role-based), ThemeContext (light/dark)
  data/           roles, nav config, and all mock domain data
  lib/            copilot answer engine (mock RAG with citations)
  pages/          Overview, KnowledgeCopilot, Documents, Agents, Maintenance,
                  Compliance, LessonsLearned, Ontology, Profile, LoginPage
  App.tsx         providers + role gating
  router.tsx      routes
```

## Where the backend plugs in later

- `src/lib/copilot.ts` → replace `answerQuery` with a real RAG endpoint.
- `src/data/mock.ts` → replace with API calls (documents, agents, RCA, compliance, lessons, ontology).
- `src/context/AuthContext.tsx` → swap local role selection for real SSO + RBAC.
