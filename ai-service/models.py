import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import shap

class XAIModelEngine:
    """
    Handles model training, inference, and Explainable AI (SHAP) extraction.
    """
    def __init__(self):
        self.model = RandomForestRegressor(n_estimators=50, random_state=42)
        self.is_trained = False
        self.feature_names = ['engagement_velocity', 'purchase_ratio', 'hype_score']

    def train(self, features_df: pd.DataFrame, target_series: pd.Series = None):
        """
        Trains the Random Forest model. 
        If target_series is None, we mock a target variable for demonstration.
        """
        if features_df.empty:
            print("[AI Engine] Not enough data to train. Skipping.")
            return

        # Ensure columns exist
        for col in self.feature_names:
            if col not in features_df.columns:
                features_df[col] = 0.0

        X = features_df[self.feature_names].fillna(0)
        
        # Mock target if not provided (e.g. predicting future revenue)
        if target_series is None:
            y = X['hype_score'] * 1.5 + np.random.normal(0, 5, size=len(X))
        else:
            y = target_series

        # Needs at least 2 samples to fit RF properly, fallback if very low data
        if len(X) < 2:
             print("[AI Engine] Need >= 2 samples. Skipping.")
             return

        self.model.fit(X, y)
        self.is_trained = True
        print("[AI Engine] Model retrained successfully. Version logged.")

    def predict_with_explanation(self, features_df: pd.DataFrame) -> dict:
        """
        Returns predictions and SHAP values for Explainable AI (XAI) dashboard.
        """
        if not self.is_trained or features_df.empty:
            return {"status": "untrained", "predictions": []}

        for col in self.feature_names:
            if col not in features_df.columns:
                features_df[col] = 0.0

        X = features_df[self.feature_names].fillna(0)
        predictions = self.model.predict(X)

        # XAI: Extract SHAP values
        explainer = shap.TreeExplainer(self.model)
        shap_values = explainer.shap_values(X)

        results = []
        for i in range(len(predictions)):
            # Pair feature names with their SHAP impact score
            explanations = {
                feat: float(shap_values[i][j]) 
                for j, feat in enumerate(self.feature_names)
            }
            
            results.append({
                "aggregateId": str(features_df.iloc[i].get('aggregateId', 'unknown')),
                "predicted_success_score": float(predictions[i]),
                "shap_explanations": explanations
            })

        return {"status": "success", "predictions": results}
