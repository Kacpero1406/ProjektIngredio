import { describe, it, expect, vi, beforeEach } from 'vitest';

const { mockParse } = vi.hoisted(() => ({
  mockParse: vi.fn()
}));

// Mock OpenAI
vi.mock('openai', () => {
  return {
    default: class {
      beta = {
        chat: {
          completions: {
            parse: mockParse
          }
        }
      };
    }
  };
});

vi.mock('openai/helpers/zod', () => ({
  zodResponseFormat: vi.fn()
}));

// Import subject AFTER hoisting and mocking
import { generateRecipeFromIngredients } from './openai.js';

describe('OpenAIService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('powinien wywołać OpenAI z poprawnymi parametrami', async () => {
    mockParse.mockResolvedValue({
      choices: [{ message: { parsed: { title: 'Test Recipe', ingredients: [], instructions: [] } } }]
    });

    const ingredients = ['pomidor', 'bazylia'];
    await generateRecipeFromIngredients(ingredients);

    expect(mockParse).toHaveBeenCalledWith(expect.objectContaining({
      model: 'gpt-4o-2024-08-06',
      messages: expect.arrayContaining([
        expect.objectContaining({ role: 'system' }),
        expect.objectContaining({ role: 'user', content: expect.stringContaining('pomidor, bazylia') })
      ])
    }));
  });

  it('powinien rzucić błąd gdy AI nie zwróci danych', async () => {
    mockParse.mockResolvedValue({
      choices: [{ message: { parsed: null } }]
    });

    await expect(generateRecipeFromIngredients(['test'])).rejects.toThrow('AI nie zwróciło poprawnego przepisu.');
  });
});
