# Formal DSS Architecture

## 1. Formal DSS Architecture Description
The 164baku ICDE is conceptually abstracted into a 5-layer decision model for theoretical clarity, while being implemented as a robust microservice architecture in the engineering layer. 

1. **Data Layer (Source of Truth):** The fundamental ingestion system (`PostgreSQL` + `Redis`) that collects raw user, sales, and production actions as immutable events.
2. **Operation Layer (Business Execution):** The business execution engine (`backend-core`) handling physical and digital operations like commerce, logistics, and production APIs.
3. **Intelligence Layer (Interpretation & AI):** The analytical tier (`ai-service`) that transforms raw data into structured insights using Feature Engineering, Predictive AI (Random Forest), and Explainable AI (SHAP).
4. **Decision Layer (Simulation & Policy):** The evaluation system utilizing the Monte Carlo Digital Twin and feedback triggers (`worker-service` & `ai-service`) to simulate outcomes, arbitrate conflict, and assess risk before execution.
5. **Visualization & Feedback Layer (Control & Learning):** The human interface (`frontend`) displaying the Market Intelligence Terminal, surfacing AI reasoning, monitoring KPIs, and closing the learning loop.

## 2. Comparative System Justification
The 164baku ICDE is structurally distinct from existing commercial tools in the following ways:
- **Vs. Traditional BI Tools (e.g., Tableau, PowerBI):** Traditional BI relies on static database queries and delayed batch processing. The ICDE utilizes a real-time event-driven decision loop, processing incoming signals instantaneously.
- **Vs. Standard E-Commerce Platforms (e.g., Shopify):** Standard platforms lack native simulation-based decision validation. The ICDE's Decision Layer allows administrators to simulate a product drop thousands of times before actual execution.
- **Vs. Standard Analytics Systems:** Analytics systems are typically open-loop (reporting only). The ICDE features a closed-loop learning mechanism that tracks its own prediction errors and triggers automatic model recalibration when Mean Absolute Percentage Error (MAPE) exceeds acceptable thresholds.
- **Unification:** Existing systems do not combine AI predictive modeling, Monte Carlo simulation, and Explainable AI (SHAP) in a single, unified architecture tailored for scarcity-driven micro-commerce.

## 3. Architecture Diagram Specification
When mapping the system for academic presentation, the structure should be visualized as follows:

* **Layer 1: Data Ingestion (`PostgreSQL/Redis`)**
  * Inputs: User Actions, Order Creations, Logistics Updates, Production Metrics.
  * Node: Redis Event Bus $\rightarrow$ PostgreSQL EventLog Database.
* **Layer 2: Operation Layer (`backend-core`)**
  * Node: Node.js Commerce & Logistics APIs.
* **Layer 3: Intelligence Layer (`ai-service`)**
  * Node: Python Pandas Pipeline $\rightarrow$ Random Forest Predictor $\rightarrow$ SHAP Explainer.
* **Layer 4: Decision Layer (`ai-service` & `worker-service`)**
  * Node: Agent-Based Monte Carlo Simulator $\rightarrow$ Policy Rule Matrix.
* **Layer 5: Visualization & Feedback Layer (`frontend`)**
  * Node: Market Intelligence Terminal (React UI).
  * Outputs: Health Indicators, XAI Panel, Drop Profitability Analysis.
