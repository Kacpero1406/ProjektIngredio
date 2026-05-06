import express from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { UserRegisterSchema, UserLoginSchema } from '@ingredio/shared';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const validatedData = UserRegisterSchema.parse(req.body);
    
    const existingUser = await User.findOne({ email: validatedData.email });
    if (existingUser) {
      return res.status(400).json({ error: 'Użytkownik o tym adresie email już istnieje' });
    }

    const user = new User(validatedData);
    await user.save();

    res.status(201).json({ message: 'Użytkownik zarejestrowany pomyślnie' });
  } catch (err: any) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    res.status(500).json({ error: 'Błąd serwera podczas rejestracji' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const validatedData = UserLoginSchema.parse(req.body);
    
    const user = await User.findOne({ email: validatedData.email });
    if (!user) {
      return res.status(401).json({ error: 'Nieprawidłowy email lub hasło' });
    }

    const isMatch = await (user as any).comparePassword(validatedData.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Nieprawidłowy email lub hasło' });
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '1h' }
    );

    res.json({ token, message: 'Zalogowano pomyślnie' });
  } catch (err: any) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    res.status(500).json({ error: 'Błąd serwera podczas logowania' });
  }
});

export default router;
