import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

// POST a new order
router.post('/', async (req, res) => {
  try {
    const { customerDetails, items, totalAmount } = req.body;
    
    const newOrder = new Order({
      customerDetails,
      items,
      totalAmount
    });

    const savedOrder = await newOrder.save();
    res.status(201).json({ message: 'Order placed successfully!', order: savedOrder });
  } catch (error) {
    res.status(500).json({ message: 'Error placing order', error: error.message });
  }
});

// GET all orders (useful for testing/admin view)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }); // Newest first
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
});

export default router;