# System Methodology and Scope

## 1. Final System Goal Definition
The 164baku ICDE is formally defined as a hybrid AI-powered Decision Support System (DSS) that integrates real-time event processing, predictive modeling, explainable AI, and simulation-based decision validation to support pricing, inventory, production, and drop strategy decisions in a limited-production micro-commerce ecosystem.

## 2. Academic DSS Framework Layer
The system architecture represents a synthesis of four distinct DSS methodologies, unifying them into a single closed-loop ecosystem:
1. **Data-Driven DSS:** Ingestion and processing of immutable event logs, user behavior metrics, and historical sales data via the PostgreSQL/Redis backbone.
2. **Model-Driven DSS:** Deployment of Random Forest predictive modeling and dynamic pricing algorithms to forecast product success probabilities.
3. **Simulation-Based DSS:** Utilization of an Agent-Based Monte Carlo "Digital Twin" system to test "What-If" scenarios before committing to real-world capital expenditure.
4. **Knowledge-Driven DSS:** Application of a rule-based decision engine combined with AI insights to enforce business heuristics (e.g., stopping a product launch if simulated margin is below the threshold).

This architecture establishes a real-time, closed-loop intelligent decision support framework specifically optimized for scarcity-driven micro-scale commerce ecosystems.

## 3. Scientific Contribution Layer
The implementation of the 164baku ICDE offers the following clear academic contributions to the field of information systems and e-commerce decision theory:
- **Unified Event-Driven DSS Architecture:** Creating a scalable framework specifically tailored for limited-drop micro-commerce, an area often ignored by traditional mass-market enterprise resource planning (ERP) systems.
- **Real-Time Closed-Loop Learning System:** Establishing an automated pipeline that continuously learns by comparing predictions, simulations, and actual outcomes to trigger autonomous model recalibration.
- **Explainable AI (XAI) Integration in E-Commerce:** Utilizing Shapley Additive exPlanations (SHAP) to provide decision transparency, moving away from "black-box" recommendations toward interpretable business intelligence.
- **Micro-Scale Digital Twin Simulation:** Developing an agent-based mathematical model capable of predicting product drop behavior, inventory pressure, and stockout probabilities under varying marketing intensities.
- **Multi-Layer Decision Pipeline:** Architecting a human-in-the-loop control mechanism that balances AI recommendations with rule-based heuristics and human administrative oversight.

## 4. System Boundaries & Scope Definition
To maintain academic rigor, the limitations and boundaries of the DSS are explicitly defined:
- **Advisory Role:** AI outputs are purely advisory, not absolute decisions. The system is designed for *decision support*, not full automation.
- **No Autonomous Financial Execution:** The system does not autonomously execute financial transactions (e.g., paying suppliers, executing ad-buys) without explicit human approval.
- **No Guarantee of Success:** The DSS provides probabilistic forecasts based on historical data patterns; it does not guarantee absolute profit or business success.
- **Partial External Observability:** External market forces (e.g., macroeconomic shifts, unrecorded viral social media trends) are only partially observable and mapped via proxy variables (social sentiment ingestion).

## 5. Limitations & Failure Cases Module
The system's weaknesses and expected failure modes are formally documented:
- **The Cold Start Problem:** For entirely new product categories without historical data, the predictive model's confidence will be inherently low, relying heavily on baseline heuristics.
- **External Shock Vulnerability:** Prediction errors are expected during unprecedented viral events or sudden external supply chain shocks that do not conform to historical event distributions.
- **Data Dependency:** The accuracy of the XAI and Simulation layers is strictly bound to the quality and completeness of the underlying `EventLog` stream. Missing or malformed event logging will directly degrade system intelligence.
- **Simulation Divergence:** Under extreme boundary conditions (e.g., highly irrational consumer panic-buying), the Monte Carlo binomial distribution assumptions may diverge significantly from real-world behavior.
