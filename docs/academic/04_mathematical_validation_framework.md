# Mathematical Validation & Research Methodology

## 1. Research Methodology Layer
The evaluation of the Decision Support System follows a rigorous empirical methodology:

### Data Sources
* **Simulated Historical Sales Data:** Baseline training sets generated via mathematical distributions to approximate e-commerce behaviors prior to system launch.
* **Real Event Logs:** Immutable, real-time JSON payloads captured from the production system capturing user interactions, cart abandonment, and confirmed sales.

### Experimental Setup
* **A/B Baseline Comparison:** The performance of the DSS is evaluated by comparing AI-assisted decision outcomes (inventory allocation, pricing strategies) against a simulated traditional baseline (manual inventory and static pricing decisions).

### Evaluation Metrics
* **Forecast Accuracy:** Measured via Mean Absolute Percentage Error (MAPE).
* **Demand Prediction Precision:** Classification accuracy of high-demand vs. low-demand product drops.
* **Simulation Accuracy:** The variance between the simulated $P_{50}$ revenue outcome and the actual real-world revenue outcome.
* **Profit Deviation Error:** The difference between predicted gross margin and actual realized margin post-production (factoring in actual physical waste vs estimated waste).

## 2. Validation & Model Performance Framework
The closed-loop learning architecture requires a formal validation system to ensure ongoing mathematical stability:

* **Prediction vs. Actual Comparison:** Every AI forecast is stored in a `PredictionLog` alongside a `ModelVersion` tag. Post-event, the actual outcome is appended to this log.
* **Model Accuracy Tracking:** The system continuously calculates the rolling MAPE over the last $N$ events.
* **Automated Retraining Triggers:** 
  * **IF** Rolling MAPE > 15%, **THEN** trigger hard model recalibration using the most recent feature engineering dataset.
* **Simulation Validation:** The Digital Twin outputs (e.g., predicted stockout probability) are scored against real-world stockout occurrences to refine the agent-based binomial distribution parameters.
* **Versioning & Rollback:** Integrated MLflow-style tracking ensures that if a newly retrained model exhibits higher divergence than the previous version, the system can autonomously rollback to the prior model weights.
