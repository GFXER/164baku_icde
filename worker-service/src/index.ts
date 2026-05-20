import Redis from 'ioredis';

// Note: we'd use native global fetch in Node 18+
const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
const subscriber = new Redis(redisUrl);

const BATCH_SIZE = 5; // Low threshold for thesis demonstration
let eventBuffer: any[] = [];

subscriber.subscribe('events_channel', (err) => {
  if (err) {
    console.error('Failed to subscribe:', err);
    return;
  }
  console.log('Worker Service subscribed to events_channel');
});

subscriber.on('message', async (channel, message) => {
  if (channel === 'events_channel') {
    try {
      const event = JSON.parse(message);
      eventBuffer.push(event);
      console.log(`[Worker] Received event: ${event.eventType} for ${event.aggregateId}`);

      if (eventBuffer.length >= BATCH_SIZE) {
        // True Learning Loop: Send batch to AI Service for Retraining
        console.log(`[Worker] Batch size reached (${BATCH_SIZE}). Triggering AI Retraining Loop...`);
        const batchToSend = [...eventBuffer];
        eventBuffer = []; // Clear buffer

        try {
          const response = await fetch('http://localhost:8000/retrain', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ events: batchToSend })
          });
          const result = await response.json();
          console.log('[Worker] AI Engine Response:', result);
          
          // Then immediately request new predictions/insights for the affected entities
          const predResponse = await fetch('http://localhost:8000/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ events: batchToSend })
          });
          const predResult = await predResponse.json();
          console.log('[Worker] AI XAI Predictions Generated:', predResult.status);

        } catch (apiErr) {
          console.error('[Worker] Failed to contact AI Engine (Ensure FastAPI is running on port 8000).');
          // Requeue events
          eventBuffer = [...batchToSend, ...eventBuffer];
        }
      }
    } catch (e) {
      console.error('Error processing message', e);
    }
  }
});
