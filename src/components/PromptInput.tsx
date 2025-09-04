import React from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { StyleOption } from '@/types';

const STYLE_OPTIONS: StyleOption[] = [
  {
    value: 'editorial',
    label: 'Editorial',
    description: 'Clean, professional photography style'
  },
  {
    value: 'streetwear',
    label: 'Streetwear',
    description: 'Urban, contemporary fashion aesthetic'
  },
  {
    value: 'vintage',
    label: 'Vintage',
    description: 'Classic, retro-inspired imagery'
  },
  {
    value: 'artistic',
    label: 'Artistic',
    description: 'Creative, abstract artistic interpretation'
  },
  {
    value: 'minimal',
    label: 'Minimal',
    description: 'Simple, clean minimalist approach'
  }
];

interface PromptInputProps {
  prompt: string;
  style: string;
  onPromptChange: (prompt: string) => void;
  onStyleChange: (style: string) => void;
  disabled?: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({
  prompt,
  style,
  onPromptChange,
  onStyleChange,
  disabled = false
}) => {
  const selectedStyleOption = STYLE_OPTIONS.find(option => option.value === style);

  return (
    <Card className="p-6 space-y-6">
      <div className="space-y-2">
        <Label htmlFor="prompt-input" className="text-sm font-medium">
          Describe your vision
        </Label>
        <Textarea
          id="prompt-input"
          placeholder="A beautiful sunset over a calm ocean with vibrant colors..."
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          disabled={disabled}
          className="min-h-[100px] resize-none"
          aria-describedby="prompt-help"
        />
        <p id="prompt-help" className="text-xs text-muted-foreground">
          Be descriptive and specific for better results
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="style-select" className="text-sm font-medium">
          Style
        </Label>
        <Select value={style} onValueChange={onStyleChange} disabled={disabled}>
          <SelectTrigger id="style-select" aria-describedby="style-help">
            <SelectValue placeholder="Choose a style" />
          </SelectTrigger>
          <SelectContent>
            {STYLE_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                <div className="flex flex-col">
                  <span className="font-medium">{option.label}</span>
                  <span className="text-xs text-muted-foreground">{option.description}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selectedStyleOption && (
          <p id="style-help" className="text-xs text-muted-foreground">
            {selectedStyleOption.description}
          </p>
        )}
      </div>
    </Card>
  );
};