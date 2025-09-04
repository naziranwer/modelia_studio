// Image utility functions for processing uploads

export interface ImageProcessingResult {
  dataUrl: string;
  width: number;
  height: number;
  originalSize: number;
  processedSize: number;
}

export class ImageProcessor {
  private static readonly MAX_DIMENSION = 1920;
  private static readonly MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  private static readonly ALLOWED_TYPES = [
    "image/jpeg",
    "image/jpg",
    "image/png",
  ];

  static validateFile(file: File): { valid: boolean; error?: string } {
    if (!this.ALLOWED_TYPES.includes(file.type)) {
      return { valid: false, error: "Only PNG and JPG files are allowed" };
    }

    if (file.size > this.MAX_FILE_SIZE) {
      return { valid: false, error: "File size must be less than 10MB" };
    }

    return { valid: true };
  }

  static async processImage(file: File): Promise<ImageProcessingResult> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        reject(new Error("Could not get canvas context"));
        return;
      }

      img.onload = () => {
        const { width: originalWidth, height: originalHeight } = img;

        // Calculate new dimensions while maintaining aspect ratio
        const { width, height } = this.calculateDimensions(
          originalWidth,
          originalHeight
        );

        // Set canvas dimensions
        canvas.width = width;
        canvas.height = height;

        // Draw and compress image
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to data URL with compression
        const dataUrl = canvas.toDataURL("image/jpeg", 0.9);

        resolve({
          dataUrl,
          width,
          height,
          originalSize: file.size,
          processedSize: this.estimateDataUrlSize(dataUrl),
        });
      };

      img.onerror = () => {
        reject(new Error("Failed to load image"));
      };

      img.src = URL.createObjectURL(file);
    });
  }

  private static calculateDimensions(
    width: number,
    height: number
  ): { width: number; height: number } {
    if (width <= this.MAX_DIMENSION && height <= this.MAX_DIMENSION) {
      return { width, height };
    }

    const aspectRatio = width / height;

    if (width > height) {
      return {
        width: this.MAX_DIMENSION,
        height: Math.round(this.MAX_DIMENSION / aspectRatio),
      };
    } else {
      return {
        width: Math.round(this.MAX_DIMENSION * aspectRatio),
        height: this.MAX_DIMENSION,
      };
    }
  }

  private static estimateDataUrlSize(dataUrl: string): number {
    // Rough estimate: base64 is ~33% larger than binary
    return Math.round((dataUrl.length * 3) / 4);
  }
}
