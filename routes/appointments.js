import express from 'express';
import Appointment from '../models/Appointment.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

// Appointments routes: create, read user-specific, update and delete.
// All modifying routes require authentication via `verifyToken` middleware.
// Book appointment
router.post('/', verifyToken, async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user appointments
router.get('/my-appointments', verifyToken, async (req, res) => {
  try {
    const appointments = await Appointment.find({ userEmail: req.user.email }).sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update appointment
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete appointment
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
