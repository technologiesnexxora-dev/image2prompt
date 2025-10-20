import { IStoredPrompt, PromptInputs } from '../types';
import { DAILY_LIMIT } from '../constants';

const getKey = (base: string, userId: string | null): string => {
    const identifier = userId || 'guest';
    return `${base}_${identifier}`;
};

interface IUsage {
  date: string;
  count: number;
}

const getToday = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const getPromptHistory = (userId: string | null): IStoredPrompt[] => {
  try {
    const historyJson = localStorage.getItem(getKey('prompt_vision_history', userId));
    return historyJson ? JSON.parse(historyJson) : [];
  } catch (error) {
    console.error("Failed to parse prompt history:", error);
    return [];
  }
};

export const savePromptHistory = (history: IStoredPrompt[], userId: string | null): void => {
    try {
        localStorage.setItem(getKey('prompt_vision_history', userId), JSON.stringify(history));
    } catch (error) {
        console.error("Failed to save prompt history:", error);
    }
};

export const getUsage = (userId: string | null): IUsage => {
    try {
        const usageJson = localStorage.getItem(getKey('prompt_vision_usage', userId));
        const usage: IUsage | null = usageJson ? JSON.parse(usageJson) : null;
        
        const today = getToday();

        if (usage && usage.date === today) {
            return usage;
        }
        
        return { date: today, count: 0 };

    } catch (error) {
        console.error("Failed to parse usage data:", error);
        return { date: getToday(), count: 0 };
    }
};

export const addPrompt = (prompt: string, inputs: PromptInputs, userId: string | null): { success: boolean, error?: string } => {
    const usage = getUsage(userId);

    if (usage.count >= DAILY_LIMIT) {
        return { success: false, error: `Daily limit of ${DAILY_LIMIT} prompts reached.` };
    }
    
    const newUsage: IUsage = { ...usage, count: usage.count + 1 };
    localStorage.setItem(getKey('prompt_vision_usage', userId), JSON.stringify(newUsage));

    const history = getPromptHistory(userId);
    const newPrompt: IStoredPrompt = {
        id: new Date().toISOString(),
        prompt,
        timestamp: Date.now(),
        inputs,
        isFavorite: false,
    };
    const newHistory = [newPrompt, ...history].slice(0, 50);
    savePromptHistory(newHistory, userId);

    return { success: true };
};