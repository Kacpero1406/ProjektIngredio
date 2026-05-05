import { Router } from 'express';
import { FridgeItem } from '../models/FridgeItem.ts';
import { AddIngredientSchema } from '@ingredio/shared';
import { searchIngredients } from '../services/autocomplete.ts';

const router = Router();

/**
 * GET /api/fridge
 * Pobieranie wszystkich składników w lodówce zalogowanego użytkownika.
 */
router.get('/', async (req: any, res) => {
  try {
    const items = await FridgeItem.find({ userId: req.user.userId });
    res.json(items);
  } catch (error) {
    console.error('Error fetching fridge items:', error);
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

/**
 * POST /api/fridge
 * Dodawanie składnika do lodówki.
 * Walidacja Zod, normalizacja nazwy do małych liter.
 */
router.post('/', async (req: any, res) => {
  try {
    const validated = AddIngredientSchema.parse(req.body);
    const normalizedName = validated.name.toLowerCase();
    
    // Sprawdź czy składnik już istnieje w lodówce użytkownika
    const existingItem = await FridgeItem.findOne({ 
      userId: req.user.userId, 
      name: normalizedName 
    });

    if (existingItem) {
      return res.status(400).json({ message: 'Składnik już znajduje się w lodówce' });
    }

    const newItem = new FridgeItem({
      userId: req.user.userId,
      name: normalizedName // pre-save hook will also handle this, but explicit is fine
    });

    await newItem.save();
    res.status(201).json(newItem);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ message: 'Nieprawidłowe dane', errors: error.errors });
    }
    console.error('Error adding fridge item:', error);
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

/**
 * DELETE /api/fridge/:id
 * Usuwanie składnika z lodówki (tylko jeśli należy do użytkownika).
 */
router.delete('/:id', async (req: any, res) => {
  try {
    const item = await FridgeItem.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!item) {
      return res.status(404).json({ message: 'Nie znaleziono składnika lub brak uprawnień' });
    }

    res.json({ message: 'Usunięto składnik' });
  } catch (error) {
    console.error('Error deleting fridge item:', error);
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

/**
 * GET /api/fridge/search?q=...
 * Autouzupełnianie składników na podstawie bazy danych (JSON).
 */
router.get('/search', (req, res) => {
  const query = req.query.q as string;
  const results = searchIngredients(query);
  res.json(results);
});

export default router;
