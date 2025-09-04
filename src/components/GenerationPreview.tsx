import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ImageProcessingResult } from '@/lib/imageUtils';

interface GenerationPreviewProps {
  image?: ImageProcessingResult;
  prompt: string;
  style: string;
  className?: string;
}

export const GenerationPreview: React.FC<GenerationPreviewProps> = ({
  image,
  prompt,
  style,
  className
}) => {
  const hasContent = image || prompt || style;

  if (!hasContent) {
    return (
      <Card className={`p-8 ${className}`}>
        <div className="text-center text-muted-foreground">
          <div className="w-16 h-16 bg-muted rounded-lg mx-auto mb-4 flex items-center justify-center">
            <span className="text-2xl">🎨</span>
          </div>
          <p className="text-lg font-medium mb-2">Live Preview</p>
          <p className="text-sm">
            Upload an image and add a prompt to see your generation preview
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className={`p-6 space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Generation Preview</h3>
        {style && (
          <Badge variant="secondary" className="font-medium">
            {style}
          </Badge>
        )}
      </div>

      {image && (
        <div className="aspect-square rounded-lg overflow-hidden bg-muted">
          <img
            src={image.dataUrl}
            alt="Preview"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      )}

      {prompt && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">Prompt</h4>
          <p className="text-sm bg-muted/50 p-3 rounded-lg border">
            {prompt}
          </p>
        </div>
      )}

      {!image && (
        <div className="aspect-square rounded-lg bg-gradient-accent border-2 border-dashed border-border flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <div className="text-4xl mb-2">📸</div>
            <p className="text-sm">Upload an image to see preview</p>
          </div>
        </div>
      )}

      {image && (
        <div className="text-xs text-muted-foreground pt-2 border-t border-border">
          <p>Image: {image.width} × {image.height}px</p>
          <p>Size: {Math.round(image.processedSize / 1024)}KB</p>
        </div>
      )}
    </Card>
  );
};