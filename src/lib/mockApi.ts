import { ApiGenerationRequest, ApiGenerationResponse, ApiError } from '@/types';

const MOCK_GENERATED_IMAGES = [
  'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=512&h=512&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=512&h=512&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=512&h=512&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=512&h=512&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=512&h=512&fit=crop&crop=center',
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generate random ID
const generateId = () => Math.random().toString(36).substring(2, 15);

export class MockApiService {
  private abortController: AbortController | null = null;

  async generateImage(
    request: ApiGenerationRequest,
    signal?: AbortSignal
  ): Promise<ApiGenerationResponse> {
    // Store abort controller for external access
    this.abortController = new AbortController();
    
    // Listen for external abort signal
    if (signal) {
      signal.addEventListener('abort', () => {
        this.abortController?.abort();
      });
    }

    try {
      // Simulate API processing time (1-2 seconds)
      const processingTime = Math.random() * 1000 + 1000;
      await delay(processingTime);

      // Check if request was aborted
      if (this.abortController.signal.aborted || signal?.aborted) {
        throw new Error('Request aborted');
      }

      // Simulate 20% error rate
      if (Math.random() < 0.2) {
        const error: ApiError = { message: 'Model overloaded' };
        throw error;
      }

      // Return successful response
      const response: ApiGenerationResponse = {
        id: generateId(),
        imageUrl: MOCK_GENERATED_IMAGES[Math.floor(Math.random() * MOCK_GENERATED_IMAGES.length)],
        prompt: request.prompt,
        style: request.style,
        createdAt: new Date().toISOString(),
      };

      return response;
    } finally {
      this.abortController = null;
    }
  }

  abort() {
    if (this.abortController) {
      this.abortController.abort();
    }
  }
}

export const mockApiService = new MockApiService();