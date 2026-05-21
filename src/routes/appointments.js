import express from 'express';
import { ObjectId } from 'mongodb';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

export default function appointmentRoutes(db) {
  const appointments = db.collection('appointments');

  // Book appointment (protected)
  router.post('/', verifyToken, async (req, res) => {
    try {
      const appointment = {
        ...req.body,
        createdAt: new Date(),
      };
      const result = await appointments.insertOne(appointment);
      res.status(201).json({ message: 'Appointment booked successfully!', id: result.insertedId });
    } catch (err) {
      res.status(500).json({ message: 'Error booking appointment.' });
    }
  });

  // Get appointments by user email (protected)
  router.get('/my-bookings', verifyToken, async (req, res) => {
    try {
      const email = req.query.email;
      if (req.user.email !== email) {
        return res.status(403).json({ message: 'Forbidden access.' });
      }
      const result = await appointments.find({ userEmail: email }).sort({ createdAt: -1 }).toArray();
      res.json(result);
    } catch (err) {
      res.status(500).json({ message: 'Error fetching bookings.' });
    }
  });

  // Update appointment (protected)
  router.put('/:id', verifyToken, async (req, res) => {
    try {
      const { id } = req.params;
      const { _id, userEmail, doctorName, ...updateData } = req.body;

      const result = await appointments.updateOne(
        { _id: new ObjectId(id) },
        { $set: updateData }
      );

      if (result.matchedCount === 0) {
        return res.status(404).json({ message: 'Appointment not found.' });
      }

      res.json({ message: 'Appointment updated successfully!' });
    } catch (err) {
      res.status(500).json({ message: 'Error updating appointment.' });
    }
  });

  // Delete appointment (protected)
  router.delete('/:id', verifyToken, async (req, res) => {
    try {
      const { id } = req.params;
      const result = await appointments.deleteOne({ _id: new ObjectId(id) });

      if (result.deletedCount === 0) {
        return res.status(404).json({ message: 'Appointment not found.' });
      }

      res.json({ message: 'Appointment deleted successfully!' });
    } catch (err) {
      res.status(500).json({ message: 'Error deleting appointment.' });
    }
  });

  return router;
}
