import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import Redis from 'ioredis';
import { commerceRouter } from './routes/commerce';
import { logisticsRouter } from './routes/logistics';
import financeRouter from './routes/finance';

const app = express();
app.use(cors());
app.use(express.json());

const prisma = new PrismaClient();

// Connect to Redis (from docker-compose)
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

// --- Event Gateway API ---
app.post('/api/events', async (req, res) => {
  try {
    const { aggregateId, eventType, payload } = req.body;

    if (!aggregateId || !eventType || !payload) {
      return res.status(400).json({ error: 'Missing required event fields' });
    }

    // 1. Persist to PostgreSQL (Source of Truth)
    const eventLog = await prisma.eventLog.create({
      data: {
        aggregateId,
        eventType,
        payload,
      },
    });

    // 2. Emit to Redis Pub/Sub for worker/AI services
    await redis.publish('events_channel', JSON.stringify(eventLog));

    return res.status(201).json({ message: 'Event emitted', event: eventLog });
  } catch (error) {
    console.error('Error processing event:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// --- Commerce & Logistics Domains ---
app.use('/api/commerce', commerceRouter);
app.use('/api/logistics', logisticsRouter);
app.use('/api/finance', financeRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend Core listening on port ${PORT}`);
});
