import React from 'react';
import { Clock, Image as ImageIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Generation } from '@/types';

interface GenerationHistoryProps {
  generations: Generation[];
  onSelectGeneration: (generation: Generation) => void;
  className?: string;
}

export const GenerationHistory: React.FC<GenerationHistoryProps> = ({
  generations,
  onSelectGeneration,
  className
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  if (generations.length === 0) {
    return (
      <Card className={`p-8 ${className}`}>
        <div className="text-center text-muted-foreground">
          <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium mb-2">No generations yet</p>
          <p className="text-sm">
            Upload an image and create your first AI generation to see it here
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <h3 className="font-semibold">Recent Generations</h3>
          <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">
            {generations.length}/5
          </span>
        </div>
      </div>
      
      <ScrollArea className="h-[400px]">
        <div className="p-4 space-y-3">
          {generations.map((generation) => (
            <Button
              key={generation.id}
              variant="ghost-glow"
              className="h-auto p-3 w-full justify-start generation-card"
              onClick={() => onSelectGeneration(generation)}
            >
              <div className="flex gap-3 w-full">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  <img
                    src={generation.imageUrl}
                    alt="Generated image"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                      {generation.style}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(generation.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm font-medium line-clamp-2 mb-1">
                    {generation.prompt}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Click to restore
                  </p>
                </div>
              </div>
            </Button>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
};