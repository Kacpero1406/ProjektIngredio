import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { authMiddleware } from '@ingredio/shared';
import fridgeRoutes from './routes/fridge.ts';

dotenv.config();

const app = express();
const PORT = process.env.PORT_FRIDGE || 3002;
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongodb:27017/ingredio';

app.use(cors());
app.use(express.json());

// Fridge routes
app.use('/api/fridge', authMiddleware(JWT_SECRET), fridgeRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'fridge-service' });
});

// Connect to MongoDB and start server
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Fridge service running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  });
