from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict, Any
from pipeline import FeatureEngineeringPipeline
from models import XAIModelEngine
from simulation import DigitalTwinSimulator
from design_automation import DecalPacker
from observability import obs_engine
from orchestrator import orchestrator
import uvicorn
import redis
import json
import os

app = FastAPI(title="164baku AI Engine")

# Initialize DSS Pillars
pipeline = FeatureEngineeringPipeline()
xai_engine = XAIModelEngine()
simulator = DigitalTwinSimulator()
packer = DecalPacker()

# Connect to Redis
redis_url = os.getenv("REDIS_URL", "redis://localhost:6379")
try:
    r = redis.Redis.from_url(redis_url)
    r.ping()
except Exception as e:
    print("Warning: Redis not connected.")
    r = None

class EventBatch(BaseModel):
    events: List[Dict[str, Any]]

@app.post("/retrain")
def trigger_retraining(batch: EventBatch):
    """
    True Learning Loop: Called by the worker service when enough new events accumulate.
    """
    if not batch.events:
        return {"status": "skipped", "reason": "No events provided"}

    # 1. Feature Engineering
    features_df = pipeline.process_events(batch.events)
    
    # 2. Train Model
    xai_engine.train(features_df)
    
    return {"status": "success", "message": "Model retrained with new event batch"}

@app.post("/predict")
def predict_success(batch: EventBatch):
    """
    Returns SHAP-explained predictions for given entities (based on recent events).
    """
    features_df = pipeline.process_events(batch.events)
    results = xai_engine.predict_with_explanation(features_df)
    
    # Optionally push insights back to Redis for the UI to consume
    if results.get("status") == "success" and r:
        for pred in results["predictions"]:
            insight = {
                "type": "AI_INSIGHT",
                "aggregateId": pred["aggregateId"],
                "data": pred
            }
            r.publish('ai_insights_channel', json.dumps(insight))

    return results

from fastapi import Request
import time

@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time_ms = (time.time() - start_time) * 1000
    obs_engine.log_latency(request.url.path, process_time_ms)
    return response

@app.post("/simulate")
def run_digital_twin(params: Dict[str, Any]):
    """
    Phase 5: Digital Twin Monte Carlo & Agent-Based Simulation.
    """
    return simulator.run_simulation(params)

@app.post("/external-signals")
def ingest_external_signals(signals: Dict[str, Any]):
    """
    Phase 4: Ingests mock external data (social sentiment, trends) 
    to influence the XAI model state.
    """
    sentiment = signals.get('social_sentiment', 0.0)
    print(f"[AI Service] Ingested external sentiment: {sentiment}")
    
    # Mock drift tracking based on incoming sentiment vs baseline 0
    obs_engine.track_drift(incoming_data_mean=sentiment, baseline_mean=0.0)

    return {"status": "ingested", "signals_processed": len(signals)}

@app.get("/metrics")
def get_observability_metrics():
    """
    Phase 5: System Observability endpoint.
    """
    return obs_engine.get_metrics()

class DecalList(BaseModel):
    decals: List[Dict[str, Any]]

@app.post("/pack-decals")
def optimize_decal_placement(payload: DecalList):
    """
    Phase 6: A4 Decal placement optimization system.
    Automatically arranges multiple decals for printing with minimal waste.
    """
    return packer.pack_decals(payload.decals)

@app.post("/api/v1/decision/evaluate")
def evaluate_decision_pipeline(params: Dict[str, Any]):
    """
    The Formal Decision Contract.
    Orchestrates prediction, simulation, and XAI into a single DecisionResult.
    """
    return orchestrator.evaluate_decision(params)

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
