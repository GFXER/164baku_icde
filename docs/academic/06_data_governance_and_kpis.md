# Data Governance, KPIs, and Explainability

## 1. KPI Definition Framework (Formal Metrics Layer)
The DSS relies on a suite of formally defined Key Performance Indicators (KPIs) continuously aggregated from the Redis/PostgreSQL event stream:
* **Inventory Turnover Rate:** Speed of inventory depletion relative to total stock.
* **Dead Stock Percentage:** Ratio of unsold inventory over 60 days relative to total production volume.
* **Drop Conversion Rate:** Ratio of `ORDER_CREATED` events to `ITEM_VIEWED` events during the first 24 hours of a drop.
* **Forecast Accuracy (MAPE / RMSE):** Mathematical error margin between AI-predicted revenue and actual realized revenue.
* **Profit Margin per Product Category:** True net margin factoring in retail price minus COGS and physical production waste.
* **Demand Volatility Index:** Calculated variance in wishlist additions and cart velocity over a fixed time window.
* **Simulation Error Rate:** The statistical divergence between the Digital Twin's $P_{50}$ prediction and real-world outcomes.

## 2. Data Governance & Integrity Layer
To ensure the mathematical validity of the predictive models, the system strictly enforces the following data governance rules:
* **Event Immutability:** Once an event is logged in the `EventLog` PostgreSQL table, it cannot be mutated or deleted.
* **Duplicate Elimination:** The backend gateway enforces idempotency using unique aggregate IDs to prevent duplicate event ingestion.
* **Timestamp Normalization:** All events across the Node.js API, Python AI Service, and Redis streams are strictly normalized to UTC.
* **Validation Rules:** Production and sales events must pass schema validation (Prisma) before being pushed to the AI feature engineering pipeline.
* **Audit Trail:** Every AI-generated recommendation and subsequent human execution is logged alongside the specific model version used to generate it.

## 3. Explainability Expansion (Human Trust Layer)
The system fundamentally rejects "black-box" AI outputs. Trust is established via the Explainability Expansion:
* **Decision Reasoning Breakdown:** Every output probability is accompanied by a SHAP (Shapley Additive exPlanations) value breakdown.
* **Feature Contribution Ranking:** Features (e.g., *Price*, *Regional Traffic*, *Hype Score*) are ranked strictly by their mathematical contribution magnitude to the final decision.
* **Confidence Scoring & Uncertainty Range:** Predictions are not presented as absolutes, but as probability ranges with an attached Confidence Score.
* **Counterfactual Logic ("Why not other option"):** By manipulating the SHAP inputs, the administrator can visually see why the AI rejected alternative scenarios (e.g., "Raising the price by $5 decreases success probability by 18% due to high price elasticity").

## 4. System Monitoring & Observability Layer
To guarantee operational stability, the system incorporates comprehensive internal observability:
* **Event Stream Latency Monitoring:** Tracking the millisecond delay between PostgreSQL ingestion and Redis broadcast.
* **Redis Queue Backlog:** Monitoring the Worker Service buffer to ensure event batches do not exceed memory limits before triggering the AI Learning Loop.
* **AI Inference Tracking:** Monitoring the specific latency of the Python FastAPI `/predict` and `/simulate` endpoints.
* **Model Drift Dashboards:** Continuously tracking the deviation between ingested external signals and historical baselines.
* **Production Pipeline Failure Detection:** Logging `FAILED` states in the `ProductionJob` table to immediately adjust COGS and True Margin calculations.
