import express from 'express';
import Review from '../models/Review.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

// Reviews routes: fetch reviews by doctor and allow authenticated users to post.

// Get reviews for a doctor
router.get('/:doctorId', async (req, res) => {
  try {
    const reviews = await Review.find({ doctorId: req.params.doctorId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add review
router.post('/', verifyToken, async (req, res) => {
  try {
    const existing = await Review.findOne({ doctorId: req.body.doctorId, userEmail: req.user.email });
    if (existing) return res.status(400).json({ message: 'You have already reviewed this doctor' });
    const review = await Review.create({ ...req.body, userEmail: req.user.email });
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
