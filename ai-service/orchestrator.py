from typing import Dict, Any
from models import MLModelEngine
from simulation import DigitalTwinSimulator

class DecisionOrchestrator:
    """
    The Formal Decision Contract.
    Consumes raw AI predictions, SHAP explainability, and Monte Carlo scenario summaries,
    normalizes them, and produces the single unified DecisionResult scientific object.
    """
    def __init__(self):
        self.ml_engine = MLModelEngine()
        self.simulator = DigitalTwinSimulator()

    def evaluate_decision(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """
        Orchestrates the full intelligence pipeline into a single truth interface.
        """
        # 1. Prediction Engine -> Raw Forecast & Explainability
        prediction_output = self.ml_engine.predict_with_shap(params)
        success_prob = prediction_output["predicted_success_probability"]
        shap_summary = prediction_output["shap_summary"]

        # 2. Simulation Engine -> Scenario Distributions
        # Pass params down to digital twin for Monte Carlo analysis
        sim_output = self.simulator.run_simulation(params)
        
        # We take the NORMAL scenario for baseline risk metrics
        normal_scenario = sim_output["results"].get("NORMAL", {})
        risk_score = normal_scenario.get("risk_score", 50.0)
        expected_revenue = normal_scenario.get("expected_revenue_range", [0,0])

        # 3. Implicit Policy Mapping (Resolving Conflicts)
        recommendation = "HOLD_AND_MONITOR"
        confidence_score = success_prob * 100.0
        
        if success_prob > 0.75 and risk_score < 40:
            recommendation = "EXECUTE_DROP"
        elif success_prob < 0.40 or risk_score > 80:
            recommendation = "BLOCK_LAUNCH"

        primary_driver = shap_summary[0]["feature"] if shap_summary else "unknown"

        # 4. Construct Final DecisionResult (The Thesis Object)
        return {
            "recommendation": recommendation,
            "confidence_score": float(round(confidence_score, 2)),
            "risk_score": float(round(risk_score, 2)),
            "expected_value_range": expected_revenue,
            "scenario_summary": {
                "scenarios_evaluated": sim_output["scenarios_evaluated"],
                "stock_depletion_probability": float(normal_scenario.get("stock_depletion_probability", 0.0))
            },
            "explanation": {
                "primary_driver": primary_driver,
                "shap_summary": shap_summary
            },
            "uncertainty_bounds": [
                float(sim_output["results"].get("CONSERVATIVE", {}).get("expected_revenue_range", [0,0])[0]),
                float(sim_output["results"].get("AGGRESSIVE", {}).get("expected_revenue_range", [0,0])[1])
            ],
            "decision_rationale": f"System recommends {recommendation} with {confidence_score:.1f}% confidence. Primary driver is {primary_driver}."
        }

orchestrator = DecisionOrchestrator()
