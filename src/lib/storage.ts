import { Generation } from '@/types';

const STORAGE_KEY = 'ai-studio-generations';
const MAX_GENERATIONS = 5;

export class StorageService {
  static getGenerations(): Generation[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading generations from storage:', error);
      return [];
    }
  }

  static saveGeneration(generation: Generation): void {
    try {
      const existing = this.getGenerations();
      const updated = [generation, ...existing].slice(0, MAX_GENERATIONS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving generation to storage:', error);
    }
  }

  static clearGenerations(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing generations from storage:', error);
    }
  }
}