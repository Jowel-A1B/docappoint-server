import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const router = express.Router();

export default function authRoutes(db) {
  const users = db.collection('users');

  // Register
  router.post('/register', async (req, res) => {
    try {
      const { name, email, photoURL, password } = req.body;

      const existingUser = await users.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists with this email.' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = {
        name,
        email,
        photoURL: photoURL || '',
        password: hashedPassword,
        createdAt: new Date(),
      };

      await users.insertOne(newUser);
      res.status(201).json({ message: 'User registered successfully!' });
    } catch (err) {
      res.status(500).json({ message: 'Server error during registration.' });
    }
  });

  // Login
  router.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await users.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: 'Invalid email or password.' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: 'Invalid email or password.' });
      }

      const token = jwt.sign(
        { email: user.email, name: user.name },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.json({
        token,
        user: {
          name: user.name,
          email: user.email,
          photoURL: user.photoURL,
        },
      });
    } catch (err) {
      res.status(500).json({ message: 'Server error during login.' });
    }
  });

  // Google/Social Login - issue JWT
  router.post('/social-login', async (req, res) => {
    try {
      const { name, email, photoURL } = req.body;

      let user = await users.findOne({ email });
      if (!user) {
        await users.insertOne({
          name,
          email,
          photoURL: photoURL || '',
          password: '',
          createdAt: new Date(),
        });
      } else {
        await users.updateOne({ email }, { $set: { name, photoURL } });
      }

      const token = jwt.sign(
        { email, name },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.json({
        token,
        user: { name, email, photoURL },
      });
    } catch (err) {
      res.status(500).json({ message: 'Server error during social login.' });
    }
  });

  // Update profile
  router.put('/update-profile', async (req, res) => {
    try {
      const { email, name, photoURL } = req.body;
      await users.updateOne({ email }, { $set: { name, photoURL } });
      res.json({ message: 'Profile updated successfully!' });
    } catch (err) {
      res.status(500).json({ message: 'Server error.' });
    }
  });

  return router;
}
