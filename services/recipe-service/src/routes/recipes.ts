import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { Recipe } from '../models/Recipe.js';
import { RecipeSchema } from '@ingredio/shared';
import { generateRecipeFromIngredients, transcribeAudio, parseVoiceIngredients } from '../services/openai.js';
import multer from 'multer';
import fs from 'fs';
import path from 'path';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// Rate limiting dla generowania przepisów - max 5 zapytań na 15 minut na IP
const generateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { message: 'Zbyt wiele próśb o wygenerowanie przepisu. Spróbuj ponownie później.' },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * POST /api/recipes/generate
 * Generowanie przepisu przez AI na podstawie listy składników.
 */
router.post('/generate', generateLimiter, async (req: any, res) => {
  try {
    const { ingredients, unselectedIngredients, smartSupplement, filters } = req.body;

    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ message: 'Lista składników jest wymagana.' });
    }

    const recipe = await generateRecipeFromIngredients(
      ingredients, 
      unselectedIngredients || [], 
      !!smartSupplement,
      filters
    );
    res.json(recipe);
  } catch (error: any) {
    console.error('Recipe generation error:', error);
    res.status(500).json({ message: error.message || 'Błąd podczas generowania przepisu.' });
  }
});

/**
 * GET /api/recipes/favorites
 * Pobieranie ulubionych przepisów użytkownika.
 */
router.get('/favorites', async (req: any, res) => {
  try {
    const recipes = await Recipe.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(recipes);
  } catch (error) {
    console.error('Error fetching favorite recipes:', error);
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

/**
 * POST /api/recipes/favorites
 * Zapisywanie przepisu do ulubionych.
 * Walidacja Zod.
 */
router.post('/favorites', async (req: any, res) => {
  try {
    const validatedData = RecipeSchema.parse(req.body);
    
    const newRecipe = new Recipe({
      ...validatedData,
      userId: req.user.userId
    });

    await newRecipe.save();
    res.status(201).json(newRecipe);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ message: 'Nieprawidłowe dane przepisu', errors: error.errors });
    }
    console.error('Error saving favorite recipe:', error);
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

/**
 * DELETE /api/recipes/favorites/:id
 * Usuwanie przepisu z ulubionych.
 */
router.delete('/favorites/:id', async (req: any, res) => {
  try {
    const recipe = await Recipe.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!recipe) {
      return res.status(404).json({ message: 'Nie znaleziono przepisu lub brak uprawnień' });
    }

    res.json({ message: 'Usunięto przepis z ulubionych' });
  } catch (error) {
    console.error('Error deleting favorite recipe:', error);
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

/**
 * POST /api/recipes/voice-parse
 * Transkrypcja i interpretacja składników z pliku audio (używa pamięci RAM).
 */
router.post('/voice-parse', upload.single('audio'), async (req: any, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Brak pliku audio.' });
  }

  try {
    // 1. Transkrypcja Whisper (z bufora w pamięci)
    const transcription = await transcribeAudio(req.file.buffer);
    
    // 2. Interpretacja GPT
    const ingredients = await parseVoiceIngredients(transcription);

    res.json({ ingredients, transcription });
  } catch (error: any) {
    console.error('Voice parse error details:', error);
    res.status(500).json({ message: error.message || 'Błąd podczas przetwarzania mowy.' });
  }
});

export default router;
