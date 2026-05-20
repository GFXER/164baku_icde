# System Architecture Mapping

This document provides the formal mapping between the **Conceptual Academic Model** (the 5-Layer DSS Architecture) and the **Engineering Implementation** (the microservice monorepo).

## The Separation of Concerns
The 164baku ICDE strictly separates the academic conceptual model from the engineering implementation. The 5-layer decision model provides conceptual clarity for mathematical and policy validation, while the microservice architecture maintains professional software engineering standards, scalability, and modularity.

## Mapping Matrix

| Academic Layer (Conceptual) | Engineering Service (Implementation) | Technical Responsibility |
| :--- | :--- | :--- |
| **1. Data Layer** | `PostgreSQL` & `Redis` | Immutable EventLog storage, Pub/Sub message broker, raw data persistence. |
| **2. Operation Layer** | `backend-core` (Node.js) | Executes CRUD operations, manages Commerce/Logistics APIs, emits events. |
| **3. Intelligence Layer** | `ai-service` (Python) | Feature engineering, Random Forest inference, and SHAP Explainability. |
| **4. Decision Layer** | `ai-service/orchestrator.py` & `worker-service` | The Decision Orchestrator acts as the formal system contract, aggregating AI/Simulation/Risk outputs into a unified `DecisionResult` JSON. The worker triggers feedback. |
| **5. Visualization & Feedback Layer** | `frontend` (Next.js) | Renders the Market Intelligence Terminal, XAI UI, and intercepts human execution commands. |

## Engineering Pipeline Flow
The actual data flow strictly adheres to the conceptual pipeline while utilizing independent engineering modules:
`PostgreSQL/Redis` $\rightarrow$ `backend-core` $\rightarrow$ `worker-service` $\rightarrow$ `ai-service` $\rightarrow$ `frontend` $\rightarrow$ (Loop back to Data Layer)
