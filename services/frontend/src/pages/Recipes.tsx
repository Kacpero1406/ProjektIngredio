/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars */
import { useState, useEffect } from 'react';
import { fridgeService } from '../services/fridge.service';
import type { FridgeItem } from '../services/fridge.service';
import { recipeService } from '../services/recipe.service';
import type { Recipe } from '../services/recipe.service';
import { ChefHat, Clock, Heart, CheckCircle2, XCircle, Loader2 } from 'lucide-react';

export default function Recipes() {
  const [fridgeItems, setFridgeItems] = useState<FridgeItem[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [smartSupplement, setSmartSupplement] = useState(false);
  const [useAllFridgeItems, setUseAllFridgeItems] = useState(false);
  
  const [filters, setFilters] = useState({
    time: 'Dowolny',
    difficulty: 'Dowolna',
    diet: 'Dowolna',
    cuisine: 'Dowolna',
    mealType: 'Dowolny'
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const fetchFridge = async () => {
      try {
        const data = await fridgeService.getFridgeItems();
        setFridgeItems(data);
        setSelectedItems([]); // Domyślnie brak zaznaczonych składników
      } catch (err) {
        setError('Nie udało się pobrać lodówki');
      }
    };
    fetchFridge();
  }, []);

  const toggleItem = (name: string) => {
    setSelectedItems(prev => 
      prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
    );
  };

  const handleGenerate = async () => {
    if (selectedItems.length === 0) {
      setError('Wybierz co najmniej jeden składnik');
      return;
    }
    
    try {
      setIsGenerating(true);
      setError(null);
      setGeneratedRecipe(null);
      setSaveSuccess(false);

      const unselectedItems = useAllFridgeItems 
        ? fridgeItems.map(i => i.name).filter(n => !selectedItems.includes(n))
        : [];

      const recipe = await recipeService.generateRecipe(selectedItems, unselectedItems, smartSupplement, filters);
      setGeneratedRecipe(recipe);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Błąd generowania przepisu. Spróbuj ponownie.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToFavorites = async () => {
    if (!generatedRecipe) return;
    try {
      await recipeService.addFavorite(generatedRecipe);
      setSaveSuccess(true);
    } catch (err: any) {
      setError('Nie udało się zapisać przepisu.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-full gap-6">
      <h1 className="text-3xl font-bold text-gray-800">Szef Kuchni AI</h1>

      {/* Konfigurator */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 shrink-0">
        <h2 className="text-lg font-semibold mb-3">Z czego gotujemy?</h2>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {fridgeItems.map(item => (
            <button
              key={item._id}
              onClick={() => toggleItem(item.name)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                selectedItems.includes(item.name)
                  ? 'bg-green-100 text-green-800 border-green-200'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
              }`}
            >
              {item.name}
            </button>
          ))}
          {fridgeItems.length === 0 && (
            <p className="text-gray-500 text-sm">Twoja lodówka jest pusta. Dodaj coś w zakładce Lodówka!</p>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6 bg-gray-50 p-4 rounded-xl">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase px-1">Czas</label>
            <select 
              value={filters.time}
              onChange={(e) => setFilters({...filters, time: e.target.value})}
              className="w-full p-2.5 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="Dowolny">Dowolny</option>
              <option value="Szybko (< 20 min)">Szybko</option>
              <option value="Standardowo (20-45 min)">Standardowo</option>
              <option value="Mam czas (> 45 min)">Mam czas</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase px-1">Trudność</label>
            <select 
              value={filters.difficulty}
              onChange={(e) => setFilters({...filters, difficulty: e.target.value})}
              className="w-full p-2.5 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="Dowolna">Dowolna</option>
              <option value="Łatwa">Łatwa</option>
              <option value="Średnia">Średnia</option>
              <option value="Wymagająca">Wymagająca</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase px-1">Dieta</label>
            <select 
              value={filters.diet}
              onChange={(e) => setFilters({...filters, diet: e.target.value})}
              className="w-full p-2.5 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="Dowolna">Dowolna</option>
              <option value="Wegetariańska">Wegetariańska</option>
              <option value="Wegańska">Wegańska</option>
              <option value="Keto">Keto</option>
              <option value="Bez glutenu">Bez glutenu</option>
              <option value="Low-carb">Low-carb</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase px-1">Kuchnia</label>
            <select 
              value={filters.cuisine}
              onChange={(e) => setFilters({...filters, cuisine: e.target.value})}
              className="w-full p-2.5 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="Dowolna">Dowolna</option>
              <option value="Polska">Polska</option>
              <option value="Włoska">Włoska</option>
              <option value="Azjatycka">Azjatycka</option>
              <option value="Meksykańska">Meksykańska</option>
              <option value="Amerykańska">Amerykańska</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase px-1">Typ</label>
            <select 
              value={filters.mealType}
              onChange={(e) => setFilters({...filters, mealType: e.target.value})}
              className="w-full p-2.5 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="Dowolny">Dowolny</option>
              <option value="Śniadanie">Śniadanie</option>
              <option value="Obiad">Obiad</option>
              <option value="Kolacja">Kolacja</option>
              <option value="Deser">Deser</option>
              <option value="Przekąska">Przekąska</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-gray-100 pt-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-3">
              <label className="flex items-center cursor-pointer">
                <div className="relative">
                  <input 
                    type="checkbox" 
                    className="sr-only" 
                    checked={useAllFridgeItems}
                    onChange={() => setUseAllFridgeItems(!useAllFridgeItems)}
                  />
                  <div className={`block w-10 h-6 rounded-full transition-colors ${useAllFridgeItems ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                  <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${useAllFridgeItems ? 'transform translate-x-4' : ''}`}></div>
                </div>
                <div className="ml-3 text-gray-700 font-medium">Pełna lodówka</div>
                <div className="ml-2 text-xs text-gray-500">(Użyj wszystkich posiadanych produktów)</div>
              </label>

              <label className="flex items-center cursor-pointer">
                <div className="relative">
                  <input 
                    type="checkbox" 
                    className="sr-only" 
                    checked={smartSupplement}
                    onChange={() => setSmartSupplement(!smartSupplement)}
                  />
                  <div className={`block w-10 h-6 rounded-full transition-colors ${smartSupplement ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                  <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${smartSupplement ? 'transform translate-x-4' : ''}`}></div>
                </div>
                <div className="ml-3 text-gray-700 font-medium">Smart Supplement</div>
                <div className="ml-2 text-xs text-gray-500">(Zezwól na dodanie brakujących składników ze sklepu)</div>
              </label>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || selectedItems.length === 0}
              className="flex items-center gap-2 bg-green-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-green-700 transition-colors disabled:opacity-50 h-fit"
            >
              {isGenerating ? <Loader2 className="animate-spin" size={20} /> : <ChefHat size={20} />}
              <span>Generuj Przepis</span>
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-100 shrink-0">
          {error}
        </div>
      )}

      {/* Wygenerowany Przepis */}
      {isGenerating && (
        <div className="flex-1 flex flex-col items-center justify-center text-green-600 min-h-[300px]">
          <ChefHat size={64} className="animate-bounce mb-4 opacity-80" />
          <p className="text-lg font-medium animate-pulse">Szef kuchni myśli...</p>
        </div>
      )}

      {generatedRecipe && !isGenerating && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col min-h-0">
          <div className="p-6 md:p-8 overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{generatedRecipe.title}</h2>
              <button
                onClick={handleSaveToFavorites}
                disabled={saveSuccess}
                className={`p-3 rounded-full transition-colors ${
                  saveSuccess ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500'
                }`}
                title="Zapisz do ulubionych"
              >
                <Heart size={24} className={saveSuccess ? 'fill-current' : ''} />
              </button>
            </div>

            <div className="flex gap-4 mb-8">
              <div className="flex items-center gap-1.5 text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg">
                <Clock size={18} />
                <span className="font-medium">{generatedRecipe.prepTimeMinutes} min</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg">
                <ChefHat size={18} />
                <span className="font-medium">{generatedRecipe.difficulty}</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <h3 className="text-lg font-bold mb-4 text-gray-800 border-b pb-2">Składniki</h3>
                <ul className="space-y-3">
                  {generatedRecipe.ingredients.filter(ing => !ing.isStaple).map((ing, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      {ing.isOwned ? (
                        <CheckCircle2 size={18} className="text-green-500 mt-0.5 shrink-0" />
                      ) : (
                        <XCircle size={18} className="text-red-400 mt-0.5 shrink-0" />
                      )}
                      <div>
                        <span className="font-medium capitalize">{ing.name}</span>
                        <span className="text-gray-500 text-sm block">{ing.amount} {ing.unit}</span>
                      </div>
                    </li>
                  ))}
                </ul>
                
                {generatedRecipe.ingredients.some(ing => ing.isStaple) && (
                  <div className="mt-6">
                    <h4 className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wider">Przyprawy i dodatki</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {generatedRecipe.ingredients.filter(ing => ing.isStaple).map((ing, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1.5 shrink-0"></span>
                          <div>
                            <span className="capitalize">{ing.name}</span>
                            {ing.amount && <span className="text-gray-400 ml-1">({ing.amount} {ing.unit})</span>}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="md:col-span-2">
                <h3 className="text-lg font-bold mb-4 text-gray-800 border-b pb-2">Przygotowanie</h3>
                <ol className="space-y-4">
                  {generatedRecipe.instructions.map((step, idx) => (
                    <li key={idx} className="flex gap-4">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-700 font-bold shrink-0">
                        {idx + 1}
                      </span>
                      <p className="text-gray-700 pt-1 leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
