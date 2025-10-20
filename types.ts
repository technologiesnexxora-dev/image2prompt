export enum PromptStyle {
  Technical = 'Technical',
  Poetic = 'Poetic',
  Artistic = 'Artistic',
  JSON = 'JSON'
}

export type Page = 'home' | 'how-to-use' | 'faqs' | 'about';

export interface PromptInputs {
  subject: string;
  negativePrompt: string;
  promptStyle: PromptStyle;
}

export interface IStoredPrompt {
  id: string;
  prompt: string;
  timestamp: number;
  inputs: PromptInputs;
  isFavorite: boolean;
}

// Fix: Add User interface for UserProfile component to resolve compilation error.
export interface User {
  name: string;
  email: string;
  picture: string;
}
