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

// --- Products ---

router.post('/products', async (req, res) => {
  try {
    const { name, type, basePrice, variants } = req.body;
    const product = await prisma.product.create({
      data: {
        name, type, basePrice,
        variants: {
          create: variants || [] // Array of { sku, color, size, material }
        }
      },
      include: { variants: true }
    });
    await emitEvent(product.id, 'PRODUCT_CREATED', { product });
    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to create product' });
  }
});

router.get('/products', async (req, res) => {
  const products = await prisma.product.findMany({ include: { variants: true } });
  return res.json(products);
});

// --- Orders ---

router.post('/orders', async (req, res) => {
  try {
    const { userId, items, shippingAddress } = req.body;
    // items: [{ variantId, quantity, price }]
    
    // In a real DSS, we'd check inventory first, but let's keep it simple for now
    const totalAmount = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    
    const order = await prisma.order.create({
      data: {
        userId,
        totalAmount,
        shippingAddress,
        items: {
          create: items
        }
      },
      include: { items: true }
    });

    await emitEvent(order.id, 'ORDER_CREATED', { order });
    return res.status(201).json(order);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to create order' });
  }
});

router.get('/orders', async (req, res) => {
  const orders = await prisma.order.findMany({ include: { items: true } });
  return res.json(orders);
});

export const commerceRouter = router;
