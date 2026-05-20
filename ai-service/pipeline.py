import pandas as pd
import numpy as np

class FeatureEngineeringPipeline:
    """
    Transforms raw EventLogs into structured features for the models.
    """
    def __init__(self):
        pass

    def process_events(self, events: list) -> pd.DataFrame:
        """
        Converts a batch of raw JSON events into a DataFrame of engineered features.
        """
        if not events:
            return pd.DataFrame()

        df = pd.DataFrame(events)
        
        # Ensure standard columns exist even if empty
        for col in ['createdAt', 'eventType', 'aggregateId']:
            if col not in df.columns:
                df[col] = None

        df['timestamp'] = pd.to_datetime(df['createdAt'], errors='coerce')
        df['event_weight'] = df['eventType'].map({
            'ITEM_VIEWED': 1,
            'WISHLIST_ADD': 5,
            'CHECKOUT_STARTED': 10,
            'ORDER_CREATED': 50
        }).fillna(1)

        features = df.groupby('aggregateId').agg(
            total_interactions=('aggregateId', 'count'),
            hype_score=('event_weight', 'sum')
        ).reset_index()

        features['engagement_velocity'] = features['total_interactions'] / 24.0
        features['purchase_ratio'] = features['hype_score'] / (features['total_interactions'] + 1)
        
        return features
