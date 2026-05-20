import time
from typing import Callable

class SystemObservability:
    """
    Tracks API latency and conceptual model drift.
    In a real thesis DSS, this would push to Prometheus.
    """
    def __init__(self):
        self.metrics = {
            "api_requests": 0,
            "total_latency_ms": 0.0,
            "drift_score": 0.0
        }

    def log_latency(self, endpoint: str, duration_ms: float):
        self.metrics["api_requests"] += 1
        self.metrics["total_latency_ms"] += duration_ms
        print(f"[Observability] {endpoint} took {duration_ms:.2f}ms")

    def track_drift(self, incoming_data_mean: float, baseline_mean: float):
        # Simplistic drift calculation
        drift = abs(incoming_data_mean - baseline_mean)
        self.metrics["drift_score"] = float(drift)
        if drift > 2.0:
            print(f"[Observability] WARNING: High data drift detected ({drift:.2f})")

    def get_metrics(self):
        avg_latency = self.metrics["total_latency_ms"] / max(1, self.metrics["api_requests"])
        return {
            "requests": self.metrics["api_requests"],
            "avg_latency_ms": avg_latency,
            "drift_score": self.metrics["drift_score"]
        }

obs_engine = SystemObservability()
