import React, { useCallback, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ImageProcessor, ImageProcessingResult } from '@/lib/imageUtils';
import { useToast } from '@/hooks/use-toast';

interface ImageUploadProps {
  onImageSelect: (result: ImageProcessingResult) => void;
  selectedImage?: ImageProcessingResult;
  className?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageSelect,
  selectedImage,
  className
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const processFile = useCallback(async (file: File) => {
    const validation = ImageProcessor.validateFile(file);
    if (!validation.valid) {
      toast({
        title: "Invalid file",
        description: validation.error,
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    try {
      const result = await ImageProcessor.processImage(file);
      onImageSelect(result);
      
      if (result.originalSize !== result.processedSize) {
        toast({
          title: "Image processed",
          description: `Image was resized to fit requirements. Original: ${Math.round(result.originalSize / 1024)}KB, Processed: ${Math.round(result.processedSize / 1024)}KB`
        });
      }
    } catch (error) {
      toast({
        title: "Processing failed",
        description: error instanceof Error ? error.message : "Failed to process image",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  }, [onImageSelect, toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      processFile(files[0]);
    }
  }, [processFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  }, [processFile]);

  const handleRemoveImage = useCallback(() => {
    onImageSelect(undefined as any);
  }, [onImageSelect]);

  if (selectedImage) {
    return (
      <Card className={`relative overflow-hidden ${className}`}>
        <div className="aspect-square relative">
          <img
            src={selectedImage.dataUrl}
            alt="Selected image"
            className="w-full h-full object-cover rounded-lg"
            loading="lazy"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 h-8 w-8"
            onClick={handleRemoveImage}
            aria-label="Remove image"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="p-3 text-sm text-muted-foreground">
          {selectedImage.width} × {selectedImage.height} pixels
        </div>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <div
        className={`upload-zone ${isDragOver ? 'dragover' : ''} ${isProcessing ? 'pulse-glow' : ''}`}
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
      >
        <input
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={isProcessing}
          aria-label="Upload image file"
        />
        
        <div className="flex flex-col items-center gap-4">
          {isProcessing ? (
            <>
              <div className="loading-spinner h-12 w-12 text-primary">
                <ImageIcon className="h-full w-full" />
              </div>
              <p className="text-primary font-medium">Processing image...</p>
            </>
          ) : (
            <>
              <Upload className="h-12 w-12 text-muted-foreground" />
              <div className="text-center">
                <p className="text-lg font-medium">Drop your image here</p>
                <p className="text-sm text-muted-foreground mt-1">
                  or click to browse • PNG, JPG up to 10MB
                </p>
              </div>
              <Button variant="studio" size="sm">
                Choose File
              </Button>
            </>
          )}
        </div>
      </div>
    </Card>
  );
};