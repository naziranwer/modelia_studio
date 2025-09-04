import React, { useState, useCallback, useEffect, useRef } from 'react';
import { ImageUpload } from '@/components/ImageUpload';
import { PromptInput } from '@/components/PromptInput';
import { GenerationPreview } from '@/components/GenerationPreview';
import { GenerationControls } from '@/components/GenerationControls';
import { GenerationHistory } from '@/components/GenerationHistory';
import { useToast } from '@/hooks/use-toast';
import { ImageProcessingResult } from '@/lib/imageUtils';
import { mockApiService } from '@/lib/mockApi';
import { StorageService } from '@/lib/storage';
import { Generation, GenerationStatus, ApiError } from '@/types';

export const AIStudio: React.FC = () => {
  // State management
  const [selectedImage, setSelectedImage] = useState<ImageProcessingResult>();
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('editorial');
  const [status, setStatus] = useState<GenerationStatus>('idle');
  const [generations, setGenerations] = useState<Generation[]>([]);
  const [retryCount, setRetryCount] = useState(0);
  
  const { toast } = useToast();
  const abortControllerRef = useRef<AbortController>();

  // Load generations from storage on mount
  useEffect(() => {
    setGenerations(StorageService.getGenerations());
  }, []);

  // Exponential backoff retry logic
  const retryWithBackoff = useCallback(async (attempt: number): Promise<void> => {
    if (attempt >= 3) {
      setStatus('error');
      setRetryCount(0);
      toast({
        title: "Generation failed",
        description: "Maximum retry attempts reached. Please try again later.",
        variant: "destructive"
      });
      return;
    }

    const delay = Math.pow(2, attempt) * 1000; // 1s, 2s, 4s
    setTimeout(async () => {
      setRetryCount(attempt + 1);
      await generateImage();
    }, delay);
  }, []);

  // Main generation function
  const generateImage = useCallback(async (): Promise<void> => {
    if (!selectedImage || !prompt.trim()) return;

    // Create new abort controller
    abortControllerRef.current = new AbortController();
    setStatus('loading');

    try {
      const response = await mockApiService.generateImage(
        {
          imageDataUrl: selectedImage.dataUrl,
          prompt: prompt.trim(),
          style
        },
        abortControllerRef.current.signal
      );

      // Success
      const newGeneration: Generation = {
        id: response.id,
        imageUrl: response.imageUrl,
        prompt: response.prompt,
        style: response.style,
        createdAt: response.createdAt
      };

      // Save to storage and update state
      StorageService.saveGeneration(newGeneration);
      setGenerations(StorageService.getGenerations());
      setStatus('success');
      setRetryCount(0);

      toast({
        title: "Generation complete!",
        description: "Your AI-generated image is ready."
      });

    } catch (error) {
      if (error instanceof Error && error.message === 'Request aborted') {
        setStatus('idle');
        setRetryCount(0);
        toast({
          title: "Generation cancelled",
          description: "The generation was cancelled by user."
        });
        return;
      }

      // Handle API errors with retry logic
      const apiError = error as ApiError;
      if (apiError.message === 'Model overloaded') {
        toast({
          title: "Model overloaded",
          description: `Retrying automatically... (attempt ${retryCount + 1}/3)`,
          variant: "destructive"
        });
        await retryWithBackoff(retryCount);
      } else {
        setStatus('error');
        setRetryCount(0);
        toast({
          title: "Generation failed",
          description: "An unexpected error occurred. Please try again.",
          variant: "destructive"
        });
      }
    }
  }, [selectedImage, prompt, style, retryCount, retryWithBackoff, toast]);

  // Abort generation
  const abortGeneration = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      mockApiService.abort();
    }
  }, []);

  // Handle generation selection from history
  const handleSelectGeneration = useCallback((generation: Generation) => {
    // Note: We can't restore the original image since we only store the generated result
    // In a real app, you might want to store the original image reference too
    setPrompt(generation.prompt);
    setStyle(generation.style);
    
    toast({
      title: "Generation restored",
      description: "Prompt and style have been restored from history."
    });
  }, [toast]);

  // Check if generation is possible
  const canGenerate = Boolean(selectedImage && prompt.trim() && status !== 'loading');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">AI</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                AI Studio
              </h1>
              <p className="text-sm text-muted-foreground">
                Transform your images with AI-powered generation
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Upload & Input */}
          <div className="space-y-6">
            <section aria-labelledby="upload-heading">
              <h2 id="upload-heading" className="text-lg font-semibold mb-4">
                1. Upload Image
              </h2>
              <ImageUpload
                onImageSelect={setSelectedImage}
                selectedImage={selectedImage}
              />
            </section>

            <section aria-labelledby="prompt-heading">
              <h2 id="prompt-heading" className="text-lg font-semibold mb-4">
                2. Describe & Style
              </h2>
              <PromptInput
                prompt={prompt}
                style={style}
                onPromptChange={setPrompt}
                onStyleChange={setStyle}
                disabled={status === 'loading'}
              />
            </section>
          </div>

          {/* Middle Column - Preview & Generate */}
          <div className="space-y-6">
            <section aria-labelledby="preview-heading">
              <h2 id="preview-heading" className="text-lg font-semibold mb-4">
                3. Preview
              </h2>
              <GenerationPreview
                image={selectedImage}
                prompt={prompt}
                style={style}
              />
            </section>

            <section aria-labelledby="generate-heading">
              <h2 id="generate-heading" className="text-lg font-semibold mb-4">
                4. Generate
              </h2>
              <GenerationControls
                status={status}
                onGenerate={generateImage}
                onAbort={abortGeneration}
                canGenerate={canGenerate}
                retryCount={retryCount}
              />
            </section>
          </div>

          {/* Right Column - History */}
          <div>
            <section aria-labelledby="history-heading">
              <h2 id="history-heading" className="text-lg font-semibold mb-4">
                Recent Generations
              </h2>
              <GenerationHistory
                generations={generations}
                onSelectGeneration={handleSelectGeneration}
              />
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};