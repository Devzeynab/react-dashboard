/**
 * LocalStorage service for persisting expense and budget data
 * Handles all CRUD operations for expenses and budget settings
 */

import { Expense, Budget } from '../types';

const EXPENSES_KEY = 'smart-expense-tracker-expenses';
const BUDGET_KEY = 'smart-expense-tracker-budget';
const THEME_KEY = 'smart-expense-tracker-theme';

/**
 * Expense Storage Operations
 */
export const expenseStorage = {
  /**
   * Get all expenses from localStorage
   */
  getAll: (): Expense[] => {
    try {
      const data = localStorage.getItem(EXPENSES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading expenses from storage:', error);
      return [];
    }
  },

  /**
   * Save expenses to localStorage
   */
  save: (expenses: Expense[]): void => {
    try {
      localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Error saving expenses to storage:', error);
    }
  },

  /**
   * Add a new expense
   */
  add: (expense: Expense): void => {
    const expenses = expenseStorage.getAll();
    expenses.push(expense);
    expenseStorage.save(expenses);
  },

  /**
   * Update an existing expense
   */
  update: (id: string, updatedExpense: Partial<Expense>): void => {
    const expenses = expenseStorage.getAll();
    const index = expenses.findIndex(exp => exp.id === id);
    if (index !== -1) {
      expenses[index] = { ...expenses[index], ...updatedExpense };
      expenseStorage.save(expenses);
    }
  },

  /**
   * Delete an expense by ID
   */
  delete: (id: string): void => {
    const expenses = expenseStorage.getAll();
    const filtered = expenses.filter(exp => exp.id !== id);
    expenseStorage.save(filtered);
  },

  /**
   * Clear all expenses
   */
  clear: (): void => {
    localStorage.removeItem(EXPENSES_KEY);
  },
};

/**
 * Budget Storage Operations
 */
export const budgetStorage = {
  /**
   * Get budget from localStorage
   */
  get: (): Budget | null => {
    try {
      const data = localStorage.getItem(BUDGET_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error reading budget from storage:', error);
      return null;
    }
  },

  /**
   * Save budget to localStorage
   */
  save: (budget: Budget): void => {
    try {
      localStorage.setItem(BUDGET_KEY, JSON.stringify(budget));
    } catch (error) {
      console.error('Error saving budget to storage:', error);
    }
  },

  /**
   * Clear budget
   */
  clear: (): void => {
    localStorage.removeItem(BUDGET_KEY);
  },
};

/**
 * Theme Storage Operations
 */
export const themeStorage = {
  /**
   * Get theme from localStorage
   */
  get: (): 'light' | 'dark' => {
    try {
      const theme = localStorage.getItem(THEME_KEY);
      return (theme === 'dark' || theme === 'light') ? theme : 'light';
    } catch (error) {
      console.error('Error reading theme from storage:', error);
      return 'light';
    }
  },

  /**
   * Save theme to localStorage
   */
  save: (theme: 'light' | 'dark'): void => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      console.error('Error saving theme to storage:', error);
    }
  },
};

