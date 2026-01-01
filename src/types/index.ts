/**
 * Type definitions for the Smart Expense Tracker application
 */

// Expense categories available in the app
export type ExpenseCategory = 
  | 'Food'
  | 'Transport'
  | 'Bills'
  | 'Shopping'
  | 'Entertainment'
  | 'Healthcare'
  | 'Education'
  | 'Other';

// Expense entity structure
export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // ISO date string
  createdAt: number; // timestamp for sorting
}

// Budget configuration
export interface Budget {
  monthlyBudget: number;
  updatedAt: number; // timestamp
}

// Statistics data for dashboard
export interface CategoryStats {
  category: ExpenseCategory;
  total: number;
  percentage: number;
  count: number;
}

export interface MonthlyStats {
  totalSpending: number;
  remainingBudget: number;
  budgetPercentage: number;
  categoryStats: CategoryStats[];
  expenseCount: number;
}

// Filter options for expense list
export interface ExpenseFilters {
  category: ExpenseCategory | 'All';
  startDate: string | null;
  endDate: string | null;
}

// Theme mode
export type ThemeMode = 'light' | 'dark';
