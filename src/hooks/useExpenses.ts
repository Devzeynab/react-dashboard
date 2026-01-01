/**
 * Custom hook for managing expenses
 * Provides CRUD operations and state management for expenses
 */

import { useState, useEffect, useCallback } from 'react';
import { Expense, ExpenseCategory } from '../types';
import { expenseStorage } from '../services/storage';

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load expenses from localStorage on mount
  useEffect(() => {
    try {
      const loadedExpenses = expenseStorage.getAll();
      // Sort by date (newest first)
      loadedExpenses.sort((a, b) => b.createdAt - a.createdAt);
      setExpenses(loadedExpenses);
      setError(null);
    } catch (err) {
      setError('Failed to load expenses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Add a new expense
   */
  const addExpense = useCallback((expense: Omit<Expense, 'id' | 'createdAt'>) => {
    try {
      const newExpense: Expense = {
        ...expense,
        id: `expense-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: Date.now(),
      };
      expenseStorage.add(newExpense);
      setExpenses(prev => [newExpense, ...prev].sort((a, b) => b.createdAt - a.createdAt));
      setError(null);
      return newExpense;
    } catch (err) {
      setError('Failed to add expense');
      console.error(err);
      throw err;
    }
  }, []);

  /**
   * Update an existing expense
   */
  const updateExpense = useCallback((id: string, updates: Partial<Expense>) => {
    try {
      expenseStorage.update(id, updates);
      setExpenses(prev =>
        prev
          .map(exp => (exp.id === id ? { ...exp, ...updates } : exp))
          .sort((a, b) => b.createdAt - a.createdAt)
      );
      setError(null);
    } catch (err) {
      setError('Failed to update expense');
      console.error(err);
      throw err;
    }
  }, []);

  /**
   * Delete an expense
   */
  const deleteExpense = useCallback((id: string) => {
    try {
      expenseStorage.delete(id);
      setExpenses(prev => prev.filter(exp => exp.id !== id));
      setError(null);
    } catch (err) {
      setError('Failed to delete expense');
      console.error(err);
      throw err;
    }
  }, []);

  /**
   * Get expenses by category
   */
  const getExpensesByCategory = useCallback(
    (category: ExpenseCategory | 'All') => {
      if (category === 'All') return expenses;
      return expenses.filter(exp => exp.category === category);
    },
    [expenses]
  );

  return {
    expenses,
    loading,
    error,
    addExpense,
    updateExpense,
    deleteExpense,
    getExpensesByCategory,
  };
};

