import numpy as np
from typing import Dict, Any

class DigitalTwinSimulator:
    """
    Scenario-Based Digital Twin Expansion for Academic Validation.
    Outputs predictive states across 4 deterministic scenarios + external influence modeling.
    """
    def __init__(self):
        self.scenarios = ['CONSERVATIVE', 'NORMAL', 'AGGRESSIVE', 'FAILURE']

    def _apply_external_influences(self, base_prob: float, signals: Dict[str, float]) -> float:
        """
        External Influence Modeling Approximation Layer:
        - influencer_multiplier: 1.0 to 3.0
        - seasonal_effect: -0.2 to +0.2 modifier
        - trend_acceleration: 1.0 to 1.5
        """
        infl_mult = signals.get('influencer_multiplier', 1.0)
        season_eff = signals.get('seasonal_effect', 0.0)
        trend_accel = signals.get('trend_acceleration', 1.0)

        adjusted_prob = (base_prob + season_eff) * infl_mult * trend_accel
        return max(0.01, min(0.99, adjusted_prob))

    def run_scenario(self, scenario_type: str, params: Dict[str, Any]) -> Dict[str, Any]:
        """
        Runs a specific Digital Twin scenario to validate decision robustness.
        """
        num_agents = params.get('num_agents', 1000)
        price_point = params.get('price_point', 50.0)
        inventory_qty = params.get('inventory_qty', 200)
        external_signals = params.get('external_signals', {})
        
        # Scenario Logic
        base_demand_prob = 0.1 # Normal baseline
        if scenario_type == 'CONSERVATIVE':
            base_demand_prob = 0.05 # Low demand, stable market
        elif scenario_type == 'AGGRESSIVE':
            base_demand_prob = 0.25 # Viral/hype-driven spike model
        elif scenario_type == 'FAILURE':
            # Mismatch: Massive demand spike but very low inventory
            base_demand_prob = 0.40
            inventory_qty = min(inventory_qty, 50) 
            
        # Apply external approximation layer
        final_prob = self._apply_external_influences(base_demand_prob, external_signals)

        # Monte Carlo runs (simulate 100 parallel worlds)
        num_worlds = 100
        sales_per_world = np.random.binomial(num_agents, final_prob, num_worlds)
        
        # Calculate Risk and Profitability Metrics
        stockout_prob = float(np.mean(sales_per_world > inventory_qty))
        revenue_per_world = np.minimum(sales_per_world, inventory_qty) * price_point
        
        # Failure Scenario Risk Score mapping
        risk_score = stockout_prob * 100 if scenario_type != 'FAILURE' else 99.9

        return {
            "scenario_type": scenario_type,
            "expected_revenue_range": [
                float(np.percentile(revenue_per_world, 10)),
                float(np.percentile(revenue_per_world, 90))
            ],
            "risk_score": float(risk_score),
            "stock_depletion_probability": float(stockout_prob),
            "optimal_pricing_recommendation": float(round(price_point * (1 + (stockout_prob * 0.2)), 2))
        }

    def run_simulation(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """
        Runs all scenarios simultaneously for the Market Intelligence Terminal.
        """
        results = {}
        for scenario in self.scenarios:
            results[scenario] = self.run_scenario(scenario, params)
        return {"scenarios_evaluated": len(self.scenarios), "results": results}
