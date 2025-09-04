import React from 'react';
import { Sparkles, Square, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { GenerationStatus } from '@/types';

interface GenerationControlsProps {
  status: GenerationStatus;
  onGenerate: () => void;
  onAbort: () => void;
  canGenerate: boolean;
  retryCount?: number;
  className?: string;
}

export const GenerationControls: React.FC<GenerationControlsProps> = ({
  status,
  onGenerate,
  onAbort,
  canGenerate,
  retryCount = 0,
  className
}) => {
  const getStatusMessage = () => {
    switch (status) {
      case 'loading':
        return retryCount > 0 
          ? `Retrying... (attempt ${retryCount + 1}/3)`
          : 'Generating your image...';
      case 'error':
        return 'Generation failed. Will retry automatically.';
      case 'success':
        return 'Generation completed successfully!';
      default:
        return 'Ready to generate';
    }
  };

  const getProgressValue = () => {
    switch (status) {
      case 'loading':
        return undefined; // Indeterminate
      case 'success':
        return 100;
      case 'error':
        return 0;
      default:
        return 0;
    }
  };

  return (
    <Card className={`p-6 space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="font-semibold flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            AI Generation
          </h3>
          <p className="text-sm text-muted-foreground">
            {getStatusMessage()}
          </p>
        </div>
        
        {retryCount > 0 && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <RotateCcw className="h-3 w-3" />
            Retry {retryCount}/3
          </div>
        )}
      </div>

      {status === 'loading' && (
        <div className="space-y-2">
          <Progress value={getProgressValue()} className="h-2" />
          <div className="flex justify-center">
            <Button
              variant="outline"
              size="sm"
              onClick={onAbort}
              className="text-destructive hover:text-destructive"
            >
              <Square className="h-3 w-3 mr-2" />
              Cancel Generation
            </Button>
          </div>
        </div>
      )}

      {status !== 'loading' && (
        <Button
          variant="generate"
          size="lg"
          onClick={onGenerate}
          disabled={!canGenerate}
          className="w-full"
        >
          <Sparkles className="h-4 w-4 mr-2" />
          {status === 'error' ? 'Try Again' : 'Generate Image'}
        </Button>
      )}

      {!canGenerate && status !== 'loading' && (
        <p className="text-xs text-muted-foreground text-center">
          Upload an image and add a prompt to generate
        </p>
      )}
    </Card>
  );
};