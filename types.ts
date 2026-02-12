export type PageView = 'generate' | 'gallery' | 'references' | 'analysis' | 'profile';

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  date: string;
  aspectRatio: string;
  liked: boolean;
}

export interface ReferenceImage {
  id: string;
  url: string;
  isMain?: boolean;
}

export interface StructuredPrompt {
  subject: string;
  medium: string;
  style: string;
  lighting: string;
  composition: string;
}

export interface AnalysisData {
  url?: string;
  dimensions: string;
  modelHash: string;
  sampler: string;
  steps: number;
  seed: string;
  model: string;
  cfgScale: number;
  prompt: string;
  negativePrompt: string;
  structuredPrompt?: StructuredPrompt;
}

export interface InspirationItem {
  id: string;
  title: string;
  model: string;
  views: string;
  url: string;
  analysis: AnalysisData;
}