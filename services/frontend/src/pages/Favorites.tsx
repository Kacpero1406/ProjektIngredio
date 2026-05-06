/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import { recipeService } from '../services/recipe.service';
import type { Recipe } from '../services/recipe.service';
import { Trash2, Clock, ChefHat, CheckCircle2, XCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function Favorites() {
  const [favorites, setFavorites] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const fetchFavorites = async () => {
    try {
      setIsLoading(true);
      const data = await recipeService.getFavorites();
      setFavorites(data);
    } catch (error) {
      console.error('Failed to fetch favorites', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    try {
      await recipeService.removeFavorite(id);
      setFavorites(favorites.filter(f => f._id !== id));
      if (expandedId === id) setExpandedId(null);
    } catch (error) {
      console.error('Failed to delete favorite', error);
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (isLoading) {
    return <div className="p-8 text-center text-gray-500">Ładowanie ulubionych...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Ulubione Przepisy</h1>

      {favorites.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-500 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <ChefHat size={48} className="mb-4 text-gray-300" />
          <p className="text-lg font-medium">Brak ulubionych przepisów</p>
          <p className="text-sm mt-1">Wygeneruj przepis i kliknij serduszko, aby go tu zapisać!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {favorites.map((recipe) => (
            <div 
              key={recipe._id} 
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all"
            >
              {/* Nagłówek Karty */}
              <div 
                className="p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50"
                onClick={() => recipe._id && toggleExpand(recipe._id)}
              >
                <div>
                  <h3 className="font-bold text-lg text-gray-800">{recipe.title}</h3>
                  <div className="flex gap-4 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Clock size={14}/> {recipe.prepTimeMinutes} min</span>
                    <span className="flex items-center gap-1"><ChefHat size={14}/> {recipe.difficulty}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-gray-400">
                  <button 
                    onClick={(e) => recipe._id && handleDelete(e, recipe._id)}
                    className="p-2 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                  {expandedId === recipe._id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </div>

              {/* Rozwinięta Treść */}
              {expandedId === recipe._id && (
                <div className="p-5 md:p-6 border-t border-gray-100 bg-gray-50/50">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                      <h4 className="font-semibold mb-3 text-gray-700">Składniki</h4>
                      <ul className="space-y-2 text-sm">
                        {recipe.ingredients.filter(ing => !ing.isStaple).map((ing, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            {ing.isOwned ? (
                              <CheckCircle2 size={16} className="text-green-500 shrink-0" />
                            ) : (
                              <XCircle size={16} className="text-red-400 shrink-0" />
                            )}
                            <div>
                              <span className="font-medium text-gray-800 capitalize">{ing.name}</span>
                              <span className="text-gray-500 block text-xs">{ing.amount}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                      
                      {recipe.ingredients.some(ing => ing.isStaple) && (
                        <div className="mt-4">
                          <h5 className="text-xs font-semibold text-gray-500 mb-2 uppercase">Dodatki z szafki</h5>
                          <ul className="space-y-1 text-xs text-gray-500">
                            {recipe.ingredients.filter(ing => ing.isStaple).map((ing, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="w-1 h-1 rounded-full bg-gray-300 mt-1.5 shrink-0"></span>
                                <div>
                                  <span className="capitalize">{ing.name}</span>
                                  {ing.amount && <span className="ml-1">({ing.amount})</span>}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="font-semibold mb-3 text-gray-700">Przygotowanie</h4>
                      <ol className="space-y-3 text-sm">
                        {recipe.instructions.map((step, idx) => (
                          <li key={idx} className="flex gap-3">
                            <span className="font-bold text-green-600 shrink-0">{idx + 1}.</span>
                            <span className="text-gray-700 leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
