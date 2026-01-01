/**
 * Custom hook for managing monthly budget
 * Provides budget state and operations
 */

import { useState, useEffect, useCallback } from 'react';
import { Budget } from '../types';
import { budgetStorage } from '../services/storage';

const DEFAULT_BUDGET = 5000; // Default monthly budget

export const useBudget = () => {
  const [budget, setBudget] = useState<Budget | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load budget from localStorage on mount
  useEffect(() => {
    try {
      const loadedBudget = budgetStorage.get();
      if (loadedBudget) {
        setBudget(loadedBudget);
      } else {
        // Initialize with default budget if none exists
        const defaultBudget: Budget = {
          monthlyBudget: DEFAULT_BUDGET,
          updatedAt: Date.now(),
        };
        budgetStorage.save(defaultBudget);
        setBudget(defaultBudget);
      }
      setError(null);
    } catch (err) {
      setError('Failed to load budget');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Update monthly budget
   */
  const updateBudget = useCallback((monthlyBudget: number) => {
    try {
      if (monthlyBudget < 0) {
        throw new Error('Budget cannot be negative');
      }
      const updatedBudget: Budget = {
        monthlyBudget,
        updatedAt: Date.now(),
      };
      budgetStorage.save(updatedBudget);
      setBudget(updatedBudget);
      setError(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update budget';
      setError(errorMessage);
      console.error(err);
      throw err;
    }
  }, []);

  return {
    budget,
    loading,
    error,
    updateBudget,
  };
};

