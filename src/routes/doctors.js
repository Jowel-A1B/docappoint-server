import express from 'express';
import { ObjectId } from 'mongodb';

const router = express.Router();

const seedDoctors = [
  {
    id: 'd1',
    name: 'Dr. Ayesha Rahman',
    specialty: 'Cardiologist',
    image: 'https://i.ibb.co/4pG4zLp/doctor1.jpg',
    experience: '10 years',
    availability: ['09:00 AM - 12:00 PM', '04:00 PM - 07:00 PM'],
    description: 'Highly experienced cardiologist specializing in heart diseases, preventive care, and patient-centered treatment.',
    hospital: 'Labaid Cardiac Hospital',
    location: 'Dhanmondi, Dhaka',
    fee: 800,
    rating: 4.9,
    totalReviews: 124,
  },
  {
    id: 'd2',
    name: 'Dr. Rahim Hossain',
    specialty: 'Neurologist',
    image: 'https://i.ibb.co/3CgwLmK/doctor2.jpg',
    experience: '12 years',
    availability: ['10:00 AM - 01:00 PM', '05:00 PM - 08:00 PM'],
    description: 'Expert neurologist with extensive experience in treating brain and nervous system disorders.',
    hospital: 'National Institute of Neurosciences',
    location: 'Sher-e-Bangla Nagar, Dhaka',
    fee: 1000,
    rating: 4.8,
    totalReviews: 98,
  },
  {
    id: 'd3',
    name: 'Dr. Fatema Begum',
    specialty: 'Pediatrician',
    image: 'https://i.ibb.co/7gKLhNs/doctor3.jpg',
    experience: '8 years',
    availability: ['08:00 AM - 11:00 AM', '03:00 PM - 06:00 PM'],
    description: 'Dedicated pediatrician providing comprehensive healthcare for infants, children, and adolescents.',
    hospital: 'Dhaka Shishu Hospital',
    location: 'Sher-e-Bangla Nagar, Dhaka',
    fee: 600,
    rating: 4.9,
    totalReviews: 211,
  },
  {
    id: 'd4',
    name: 'Dr. Kamal Uddin',
    specialty: 'Orthopedic Surgeon',
    image: 'https://i.ibb.co/QFcXKHp/doctor4.jpg',
    experience: '15 years',
    availability: ['09:00 AM - 12:00 PM', '06:00 PM - 09:00 PM'],
    description: 'Renowned orthopedic surgeon specializing in joint replacement, sports injuries, and spine surgery.',
    hospital: 'Square Hospital',
    location: 'West Panthapath, Dhaka',
    fee: 1200,
    rating: 4.7,
    totalReviews: 89,
  },
  {
    id: 'd5',
    name: 'Dr. Nasrin Akter',
    specialty: 'Dermatologist',
    image: 'https://i.ibb.co/F4qWgXK/doctor5.jpg',
    experience: '7 years',
    availability: ['11:00 AM - 02:00 PM', '04:00 PM - 07:00 PM'],
    description: 'Skilled dermatologist offering treatments for skin conditions, cosmetic procedures, and hair care.',
    hospital: 'Popular Medical Centre',
    location: 'Dhanmondi, Dhaka',
    fee: 700,
    rating: 4.6,
    totalReviews: 73,
  },
  {
    id: 'd6',
    name: 'Dr. Ariful Islam',
    specialty: 'Gastroenterologist',
    image: 'https://i.ibb.co/TRYKfSR/doctor6.jpg',
    experience: '11 years',
    availability: ['08:00 AM - 11:00 AM', '05:00 PM - 08:00 PM'],
    description: 'Experienced gastroenterologist treating digestive system diseases, liver conditions, and GI disorders.',
    hospital: 'Bangabandhu Sheikh Mujib Medical University',
    location: 'Shahbag, Dhaka',
    fee: 900,
    rating: 4.8,
    totalReviews: 156,
  },
];

export default function doctorRoutes(db) {
  const doctors = db.collection('doctors');

  // Seed doctors if empty
  router.get('/seed', async (req, res) => {
    try {
      const count = await doctors.countDocuments();
      if (count === 0) {
        await doctors.insertMany(seedDoctors);
        res.json({ message: 'Doctors seeded successfully!', count: seedDoctors.length });
      } else {
        res.json({ message: 'Doctors already exist.', count });
      }
    } catch (err) {
      res.status(500).json({ message: 'Seeding failed.' });
    }
  });

  // Get all doctors (with optional search)
  router.get('/', async (req, res) => {
    try {
      const search = req.query.search || '';
      const sortBy = req.query.sort || '';

      let query = {};
      if (search) {
        query.name = { $regex: search, $options: 'i' };
      }

      let sortOption = {};
      if (sortBy === 'fee_asc') sortOption = { fee: 1 };
      else if (sortBy === 'fee_desc') sortOption = { fee: -1 };
      else if (sortBy === 'rating') sortOption = { rating: -1 };

      const result = await doctors.find(query).sort(sortOption).toArray();
      res.json(result);
    } catch (err) {
      res.status(500).json({ message: 'Error fetching doctors.' });
    }
  });

  // Get top rated doctors (home page - only 3)
  router.get('/top-rated', async (req, res) => {
    try {
      const result = await doctors.find().sort({ rating: -1 }).limit(3).toArray();
      res.json(result);
    } catch (err) {
      res.status(500).json({ message: 'Error fetching top doctors.' });
    }
  });

  // Get single doctor
  router.get('/:id', async (req, res) => {
    try {
      const { id } = req.params;
      let doctor;
      if (ObjectId.isValid(id)) {
        doctor = await doctors.findOne({ _id: new ObjectId(id) });
      }
      if (!doctor) {
        doctor = await doctors.findOne({ id });
      }
      if (!doctor) return res.status(404).json({ message: 'Doctor not found.' });
      res.json(doctor);
    } catch (err) {
      res.status(500).json({ message: 'Error fetching doctor.' });
    }
  });

  return router;
}
