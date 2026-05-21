import express from 'express';
import Doctor from '../models/Doctor.js';

// Doctors routes: provide listing, single fetch, top-rated and a seed endpoint.
// Seed endpoint is intended for initial dev population only.

const router = express.Router();

// Get all doctors (with optional search)
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    if (search) {
      query = { name: { $regex: search, $options: 'i' } };
    }
    const doctors = await Doctor.find(query);
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get top rated doctors
router.get('/top-rated', async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ rating: -1 }).limit(3);
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single doctor
router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Seed doctors (run once)
router.post('/seed', async (req, res) => {
  try {
    await Doctor.deleteMany({});
    const doctors = [
      {
        name: "Dr. Ayesha Rahman",
        specialty: "Cardiologist",
        image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&h=400&fit=crop&crop=faces",
        experience: "10 years",
        availability: ["09:00 AM - 12:00 PM", "04:00 PM - 07:00 PM"],
        description: "Highly experienced cardiologist specializing in heart diseases, preventive care, and patient-centered treatment.",
        hospital: "Labaid Cardiac Hospital",
        location: "Dhanmondi, Dhaka",
        fee: 800,
        rating: 4.9,
      },
      {
        name: "Dr. Rafiqul Islam",
        specialty: "Neurologist",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=faces",
        experience: "15 years",
        availability: ["10:00 AM - 01:00 PM", "05:00 PM - 08:00 PM"],
        description: "Expert neurologist with extensive experience in treating brain and nervous system disorders.",
        hospital: "Square Hospital",
        location: "Panthapath, Dhaka",
        fee: 1200,
        rating: 4.8,
      },
      {
        name: "Dr. Fatema Begum",
        specialty: "Pediatrician",
        image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=400&h=400&fit=crop&crop=faces",
        experience: "8 years",
        availability: ["08:00 AM - 11:00 AM", "03:00 PM - 06:00 PM"],
        description: "Dedicated pediatrician providing comprehensive child healthcare from newborns to teenagers.",
        hospital: "Dhaka Shishu Hospital",
        location: "Sher-e-Bangla, Dhaka",
        fee: 600,
        rating: 4.7,
      },
      {
        name: "Dr. Mahbubur Rahman",
        specialty: "Orthopedic Surgeon",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=faces",
        experience: "12 years",
        availability: ["09:00 AM - 12:00 PM", "06:00 PM - 09:00 PM"],
        description: "Specialized in bone and joint surgeries with a focus on minimally invasive procedures.",
        hospital: "National Institute of Traumatology",
        location: "Sher-e-Bangla Nagar, Dhaka",
        fee: 1000,
        rating: 4.6,
      },
      {
        name: "Dr. Sadia Islam",
        specialty: "Dermatologist",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=faces",
        experience: "7 years",
        availability: ["11:00 AM - 02:00 PM", "04:00 PM - 07:00 PM"],
        description: "Expert in skin, hair and nail disorders with special interest in cosmetic dermatology.",
        hospital: "Popular Medical Centre",
        location: "Dhanmondi, Dhaka",
        fee: 700,
        rating: 4.5,
      },
      {
        name: "Dr. Kamal Hossain",
        specialty: "Gastroenterologist",
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=faces",
        experience: "11 years",
        availability: ["10:00 AM - 01:00 PM", "05:00 PM - 08:00 PM"],
        description: "Specialist in digestive system disorders including liver, stomach, and intestinal diseases.",
        hospital: "BIRDEM General Hospital",
        location: "Shahbag, Dhaka",
        fee: 900,
        rating: 4.4,
      },
    ];
    await Doctor.insertMany(doctors);
    res.json({ message: 'Doctors seeded successfully', count: doctors.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;