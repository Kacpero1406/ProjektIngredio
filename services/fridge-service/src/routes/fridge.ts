import { Router } from 'express';
import { FridgeItem } from '../models/FridgeItem.ts';
import { AddIngredientSchema, UpdateIngredientSchema } from '@ingredio/shared';
import { searchIngredients } from '../services/autocomplete.ts';

const router = Router();

/**
 * GET /api/fridge
 * Pobieranie wszystkich składników w lodówce zalogowanego użytkownika.
 */
router.get('/', async (req: any, res) => {
  try {
    const items = await FridgeItem.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    console.error('Error fetching fridge items:', error);
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

/**
 * POST /api/fridge
 * Dodawanie składnika do lodówki.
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
      name: normalizedName,
      amount: validated.amount,
      unit: validated.unit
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
 * PUT /api/fridge/:id
 * Edycja składnika w lodówce.
 */
router.put('/:id', async (req: any, res) => {
  try {
    const validated = UpdateIngredientSchema.parse(req.body);
    
    const updateData: any = {};
    if (validated.name) updateData.name = validated.name.toLowerCase();
    if (validated.amount !== undefined) updateData.amount = validated.amount;
    if (validated.unit !== undefined) updateData.unit = validated.unit;

    const item = await FridgeItem.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      { $set: updateData },
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ message: 'Nie znaleziono składnika lub brak uprawnień' });
    }

    res.json(item);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ message: 'Nieprawidłowe dane', errors: error.errors });
    }
    console.error('Error updating fridge item:', error);
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

/**
 * POST /api/fridge/batch
 * Masowe dodawanie składników do lodówki.
 */
router.post('/batch', async (req: any, res) => {
  try {
    const { ingredients } = req.body;
    if (!ingredients || !Array.isArray(ingredients)) {
      return res.status(400).json({ message: 'Lista składników jest wymagana' });
    }

    const userId = req.user.userId;
    const addedItems = [];

    for (const item of ingredients) {
      const normalizedName = item.name.toLowerCase();
      
      // Sprawdź czy już istnieje
      const existing = await FridgeItem.findOne({ userId, name: normalizedName });
      if (!existing) {
        const newItem = new FridgeItem({
          userId,
          name: normalizedName,
          amount: item.amount,
          unit: item.unit
        });
        await newItem.save();
        addedItems.push(newItem);
      }
    }

    res.status(201).json(addedItems);
  } catch (error) {
    console.error('Error batch adding items:', error);
    res.status(500).json({ message: 'Błąd serwera podczas masowego dodawania' });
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
