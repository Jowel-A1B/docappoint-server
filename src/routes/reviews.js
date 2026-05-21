import express from 'express';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

export default function reviewRoutes(db) {
  const reviews = db.collection('reviews');

  // Add review (protected)
  router.post('/', verifyToken, async (req, res) => {
    try {
      const review = {
        ...req.body,
        createdAt: new Date(),
      };
      await reviews.insertOne(review);
      res.status(201).json({ message: 'Review added successfully!' });
    } catch (err) {
      res.status(500).json({ message: 'Error adding review.' });
    }
  });

  // Get reviews by doctor id
  router.get('/:doctorId', async (req, res) => {
    try {
      const { doctorId } = req.params;
      const result = await reviews.find({ doctorId }).sort({ createdAt: -1 }).toArray();
      res.json(result);
    } catch (err) {
      res.status(500).json({ message: 'Error fetching reviews.' });
    }
  });

  return router;
}
