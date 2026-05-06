/* eslint-disable @typescript-eslint/no-explicit-any, react-hooks/set-state-in-effect, @typescript-eslint/no-unused-vars */
import { useState, useEffect, useRef } from 'react';
import { fridgeService } from '../services/fridge.service';
import type { FridgeItem } from '../services/fridge.service';
import { recipeService } from '../services/recipe.service';
import { Trash2, Plus, Search, Edit2, Check, X, Mic, Loader2 } from 'lucide-react';

const UNITS = ['szt.', 'g', 'kg', 'ml', 'l', 'opak.', 'ząbek', 'pęczek'];

export default function Fridge() {
  const [items, setItems] = useState<FridgeItem[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [amountValue, setAmountValue] = useState<string>('');
  const [unitValue, setUnitValue] = useState<string>('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Voice state
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessingVoice, setIsProcessingVoice] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAmount, setEditAmount] = useState<string>('');
  const [editUnit, setEditUnit] = useState('');

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchItems = async () => {
    try {
      setIsLoading(true);
      const data = await fridgeService.getFridgeItems();
      setItems(data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Błąd pobierania lodówki');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (!inputValue.trim()) {
      setSuggestions([]);
      return;
    }

    timeoutRef.current = setTimeout(async () => {
      try {
        const results = await fridgeService.searchIngredients(inputValue);
        setSuggestions(results);
      } catch (err) {
        console.error('Błąd podpowiedzi', err);
      }
    }, 300);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [inputValue]);

  const handleAdd = async (name: string) => {
    if (!name.trim()) return;
    try {
      setIsAdding(true);
      const amount = amountValue ? parseFloat(amountValue) : undefined;
      await fridgeService.addFridgeItem(name, amount, unitValue || undefined);
      setInputValue('');
      setAmountValue('');
      setUnitValue('');
      setSuggestions([]);
      setError(null);
      await fetchItems();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Błąd dodawania składnika');
    } finally {
      setIsAdding(false);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await handleVoiceUpload(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error('Error starting recording:', err);
      setError('Nie udało się uzyskać dostępu do mikrofonu.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleVoiceUpload = async (blob: Blob) => {
    try {
      setIsProcessingVoice(true);
      setError(null);
      
      // 1. Parse voice to ingredients
      const { ingredients, transcription } = await recipeService.parseVoice(blob);
      
      if (ingredients.length === 0) {
        setError(`Nie rozpoznano składników w mowie: "${transcription}"`);
        return;
      }

      // 2. Batch add to fridge
      await fridgeService.addFridgeItemsBatch(ingredients);
      
      // 3. Refresh list
      await fetchItems();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Błąd przetwarzania mowy');
    } finally {
      setIsProcessingVoice(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fridgeService.removeFridgeItem(id);
      setItems(items.filter((item) => item._id !== id));
      setError(null);
    } catch (err: any) {
      setError('Błąd usuwania składnika');
    }
  };

  const startEditing = (item: FridgeItem) => {
    setEditingId(item._id);
    setEditName(item.name);
    setEditAmount(item.amount?.toString() || '');
    setEditUnit(item.unit || '');
  };

  const cancelEditing = () => {
    setEditingId(null);
  };

  const handleUpdate = async (id: string) => {
    try {
      const amount = editAmount ? parseFloat(editAmount) : null;
      await fridgeService.updateFridgeItem(id, {
        name: editName,
        amount: amount as any, // Cast to any because it can be null to clear it
        unit: editUnit || null as any
      });
      setEditingId(null);
      await fetchItems();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Błąd edycji składnika');
    }
  };

  return (
    <div className="max-w-2xl mx-auto h-full flex flex-col">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Moja Lodówka</h1>

      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-2 relative">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAdd(inputValue);
              }}
              placeholder="Dodaj składnik (np. pomidor)..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
              disabled={isAdding}
            />
            {/* Suggestions dropdown */}
            {suggestions.length > 0 && (
              <ul className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                {suggestions.map((suggestion: any, idx) => {
                  const suggestionText = String(typeof suggestion === 'string' ? suggestion : (suggestion?.name || ''));
                  if (!suggestionText) return null;
                  
                  return (
                    <li
                      key={idx}
                      onClick={() => handleAdd(suggestionText)}
                      className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-gray-700 border-b last:border-b-0 border-gray-100"
                    >
                      {suggestionText}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          
          <div className="flex gap-2">
            <input
              type="number"
              value={amountValue}
              onChange={(e) => setAmountValue(e.target.value)}
              placeholder="Ilość"
              className="w-24 px-3 py-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-green-500 outline-none"
              disabled={isAdding}
            />
            <select
              value={unitValue}
              onChange={(e) => setUnitValue(e.target.value)}
              className="w-28 px-2 py-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-green-500 outline-none bg-white"
              disabled={isAdding}
            >
              <option value="">Jednostka</option>
              {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
            <button
              onClick={() => handleAdd(inputValue)}
              disabled={isAdding || isProcessingVoice || !inputValue.trim()}
              className="px-4 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:opacity-50 transition-colors shadow-sm flex items-center justify-center"
            >
              <Plus size={20} />
            </button>
            <button
              onClick={isRecording ? stopRecording : startRecording}
              disabled={isAdding || isProcessingVoice}
              className={`px-4 py-3 rounded-xl transition-all shadow-sm flex items-center justify-center ${
                isRecording 
                  ? 'bg-red-500 text-white animate-pulse' 
                  : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
              }`}
              title={isRecording ? 'Zatrzymaj nagrywanie' : 'Dodaj głosowo'}
            >
              {isProcessingVoice ? <Loader2 className="animate-spin" size={20} /> : <Mic size={20} />}
            </button>
          </div>
        </div>
        {isRecording && (
          <p className="text-xs text-red-500 mt-2 font-medium flex items-center gap-1">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
            Nagrywanie... Powiedz co chcesz dodać (np. "dwa litry mleka i masło")
          </p>
        )}
        {isProcessingVoice && (
          <p className="text-xs text-blue-500 mt-2 font-medium flex items-center gap-1">
            <Loader2 className="animate-spin" size={12} />
            Analizowanie mowy przez AI...
          </p>
        )}
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)}><X size={16} /></button>
        </div>
      )}

      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">Ładowanie...</div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-gray-500 flex-1 flex flex-col items-center justify-center">
            <div className="bg-gray-50 p-4 rounded-full mb-3">
              <Search size={32} className="text-gray-400" />
            </div>
            <p>Twoja lodówka jest pusta.</p>
            <p className="text-sm mt-1">Zacznij dodawać składniki powyżej!</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100 overflow-y-auto flex-1 p-2">
            {items.map((item) => (
              <li
                key={item._id}
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl group transition-colors"
              >
                {editingId === item._id ? (
                  <div className="flex flex-1 gap-2 items-center">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="flex-1 px-2 py-1 border rounded-lg text-sm focus:ring-1 focus:ring-green-500 outline-none"
                    />
                    <input
                      type="number"
                      value={editAmount}
                      onChange={(e) => setEditAmount(e.target.value)}
                      className="w-16 px-2 py-1 border rounded-lg text-sm focus:ring-1 focus:ring-green-500 outline-none"
                    />
                    <select
                      value={editUnit}
                      onChange={(e) => setEditUnit(e.target.value)}
                      className="w-24 px-1 py-1 border rounded-lg text-sm focus:ring-1 focus:ring-green-500 outline-none bg-white"
                    >
                      <option value="">Jedn.</option>
                      {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                    </select>
                    <button
                      onClick={() => handleUpdate(item._id)}
                      className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg"
                    >
                      <Check size={18} />
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg"
                    >
                      <X size={18} />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-baseline gap-2">
                      <span className="font-medium text-gray-800 capitalize">
                        {item.name}
                      </span>
                      {(item.amount || item.unit) && (
                        <span className="text-sm text-gray-500">
                          {item.amount} {item.unit}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => startEditing(item)}
                        className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors md:opacity-0 md:group-hover:opacity-100"
                        aria-label="Edytuj składnik"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors md:opacity-0 md:group-hover:opacity-100"
                        aria-label="Usuń składnik"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
