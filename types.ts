export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  text: string;
  category: 'General' | 'Detail';
}

export interface ModifierCategory {
  id: string;
  title: string;
  options: string[];
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  result: string | null;
}