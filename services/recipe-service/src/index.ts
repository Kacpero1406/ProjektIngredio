import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { authMiddleware } from '@ingredio/shared';
import recipeRoutes from './routes/recipes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT_RECIPE || 3003;
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongodb:27017/ingredio';

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/recipes', authMiddleware(JWT_SECRET), recipeRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'recipe-service' });
});

// Connect to MongoDB and start server
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Recipe Service connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Recipe service running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  });
