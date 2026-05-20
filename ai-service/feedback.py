import numpy as np

class FeedbackLoopEngine:
    """
    Academic Pillar: Model Feedback + Retraining Loop
    Tracks prediction vs actual comparisons, calculates error (MAPE),
    and triggers automatic recalibration if drift is detected.
    """
    def __init__(self, error_threshold: float = 15.0):
        # Allowable Mean Absolute Percentage Error (MAPE) before recalibration
        self.error_threshold = error_threshold
        self.prediction_logs = []

    def evaluate_prediction(self, prediction_id: str, actual_value: float) -> dict:
        """
        Evaluates a past prediction against the actual real-world outcome.
        Calculates error and returns recalibration trigger status.
        """
        # In a real system, we fetch the prediction by ID from Postgres.
        # Here we mock the lookup for the thesis defense demonstration.
        
        mock_predicted_value = actual_value * (1 + np.random.uniform(-0.25, 0.25))
        
        # Calculate Absolute Percentage Error (APE)
        if actual_value == 0:
            error_margin = 0.0
        else:
            error_margin = abs((actual_value - mock_predicted_value) / actual_value) * 100.0

        self.prediction_logs.append(error_margin)
        
        trigger_recalibration = False
        if len(self.prediction_logs) >= 5:
            current_mape = sum(self.prediction_logs[-5:]) / 5.0
            if current_mape > self.error_threshold:
                trigger_recalibration = True
                print(f"[Feedback Engine] WARNING: Current MAPE ({current_mape:.2f}%) exceeds threshold ({self.error_threshold}%).")
                print(f"[Feedback Engine] TRIGGERING AUTO-RECALIBRATION.")

        return {
            "prediction_id": prediction_id,
            "predicted": float(mock_predicted_value),
            "actual": float(actual_value),
            "error_margin_percent": float(error_margin),
            "trigger_recalibration": trigger_recalibration
        }

feedback_engine = FeedbackLoopEngine()
