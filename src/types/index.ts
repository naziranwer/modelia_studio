export interface Generation {
  id: string;
  imageUrl: string;
  prompt: string;
  style: string;
  createdAt: string;
}

export interface ApiGenerationRequest {
  imageDataUrl: string;
  prompt: string;
  style: string;
}

export interface ApiGenerationResponse {
  id: string;
  imageUrl: string;
  prompt: string;
  style: string;
  createdAt: string;
}

export interface ApiError {
  message: string;
}

export type StyleOption = {
  value: string;
  label: string;
  description: string;
};

export type GenerationStatus = 'idle' | 'loading' | 'success' | 'error';