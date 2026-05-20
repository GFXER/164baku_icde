import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import Redis from 'ioredis';

const router = Router();
const prisma = new PrismaClient();
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

// Utility to emit events
const emitEvent = async (aggregateId: string, eventType: string, payload: any) => {
  const event = await prisma.eventLog.create({
    data: { aggregateId, eventType, payload }
  });
  await redis.publish('events_channel', JSON.stringify(event));
  return event;
};

// --- Inventory ---

router.get('/inventory', async (req, res) => {
  const inventory = await prisma.inventory.findMany({ include: { variant: true } });
  return res.json(inventory);
});

router.post('/inventory/update', async (req, res) => {
  try {
    const { variantId, quantityDelta, location } = req.body;
    
    const inventory = await prisma.inventory.upsert({
      where: { variantId },
      update: { quantity: { increment: quantityDelta }, location },
      create: { variantId, quantity: quantityDelta, location }
    });

    await emitEvent(variantId, 'INVENTORY_UPDATED', { inventory, quantityDelta });
    return res.json(inventory);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update inventory' });
  }
});

// --- Production Jobs ---

router.post('/production-jobs', async (req, res) => {
  try {
    const { variantId } = req.body;
    const job = await prisma.productionJob.create({
      data: { variantId, status: 'QUEUED' }
    });
    await emitEvent(job.id, 'PRODUCTION_JOB_QUEUED', { job });
    return res.status(201).json(job);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to queue production job' });
  }
});

router.patch('/production-jobs/:id/status', async (req, res) => {
  try {
    const { status, materialUsed, failureReason } = req.body; // e.g. PRINTING, COMPLETED, FAILED
    const job = await prisma.productionJob.update({
      where: { id: req.params.id },
      data: { status, materialUsed, failureReason }
    });
    
    await emitEvent(job.id, `PRODUCTION_JOB_${status}`, { job });
    return res.json(job);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update production job' });
  }
});

router.get('/production-jobs', async (req, res) => {
  const jobs = await prisma.productionJob.findMany({ include: { variant: true } });
  return res.json(jobs);
});

export const logisticsRouter = router;
