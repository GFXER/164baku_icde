# Decision Policy & Human-in-the-Loop Model

## 1. Decision Policy Engine
The DSS operates on an explicit set of heuristic decision rules. The AI does not make decisions in a vacuum; its probabilistic outputs are filtered through strict business logic thresholds to generate actionable recommendations.

### Explicit Decision Rules:
* **Drop Execution Policy:**
  * **IF** Demand Forecast ($P_{success}$) > 80% **AND** Inventory Levels < 15% of total capacity, **THEN** recommend immediate Drop Execution.
* **Launch Blocking Policy:**
  * **IF** Predicted Net Profit Margin ($M_{net}$) < 35% (factoring in COGS and 3D print waste), **THEN** block product launch and require manual financial review.
* **Restock Trigger Policy:**
  * **IF** AI-calculated Inventory Risk Score > 0.85 **AND** Regional Demand Velocity is increasing, **THEN** trigger automated restock recommendation to the Production Job queue.
* **Uncertainty Flagging:**
  * **IF** Monte Carlo Simulation Variance ($\sigma_{sales}^2$) > Acceptable Threshold, **THEN** flag the decision with high uncertainty, requiring further manual validation.

This creates structured, mathematically sound decision logic layered on top of raw AI outputs.

## 2. Human-in-the-Loop (HITL) Model
To mitigate the risks associated with fully autonomous algorithmic systems (e.g., algorithmic pricing spirals, unchecked capital expenditure), the system enforces a strict decision authority hierarchy:

1. **AI System (Advisory):** Responsible for high-speed data ingestion, probability prediction, simulation generation, and localized recommendation.
2. **System Engine (Validation):** Responsible for executing the Decision Policy Engine, validating AI recommendations against hard business constraints (e.g., maximum budget, physical production limits), and generating Risk Scores.
3. **Human Administrator (Execution Authority):** Retains absolute final execution authority. Only the human admin can initiate a physical product drop, finalize a pricing change, or authorize a production run. 

The DSS serves to significantly reduce the cognitive load of the administrator by presenting a mathematically validated set of options (and their simulated outcomes), but it remains fundamentally advisory.
