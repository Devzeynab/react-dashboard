/**
 * Statistics calculation service
 * Computes various statistics from expense data
 */

import { Expense, CategoryStats, MonthlyStats, ExpenseCategory } from '../types';

/**
 * Get current month's start and end dates
 */
export const getCurrentMonthRange = (): { start: string; end: string } => {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  
  return {
    start: start.toISOString().split('T')[0],
    end: end.toISOString().split('T')[0],
  };
};

/**
 * Filter expenses for current month
 */
export const getCurrentMonthExpenses = (expenses: Expense[]): Expense[] => {
  const { start, end } = getCurrentMonthRange();
  return expenses.filter(expense => {
    return expense.date >= start && expense.date <= end;
  });
};

/**
 * Calculate category statistics
 */
export const calculateCategoryStats = (
  expenses: Expense[],
  totalSpending: number
): CategoryStats[] => {
  const categoryMap = new Map<ExpenseCategory, { total: number; count: number }>();

  // Initialize all categories
  const categories: ExpenseCategory[] = [
    'Food',
    'Transport',
    'Bills',
    'Shopping',
    'Entertainment',
    'Healthcare',
    'Education',
    'Other',
  ];

  categories.forEach(cat => {
    categoryMap.set(cat, { total: 0, count: 0 });
  });

  // Aggregate expenses by category
  expenses.forEach(expense => {
    const current = categoryMap.get(expense.category) || { total: 0, count: 0 };
    categoryMap.set(expense.category, {
      total: current.total + expense.amount,
      count: current.count + 1,
    });
  });

  // Convert to array and calculate percentages
  return Array.from(categoryMap.entries())
    .map(([category, data]) => ({
      category,
      total: data.total,
      percentage: totalSpending > 0 ? (data.total / totalSpending) * 100 : 0,
      count: data.count,
    }))
    .filter(stat => stat.total > 0) // Only include categories with expenses
    .sort((a, b) => b.total - a.total); // Sort by total descending
};

/**
 * Calculate monthly statistics
 */
export const calculateMonthlyStats = (
  expenses: Expense[],
  monthlyBudget: number
): MonthlyStats => {
  const currentMonthExpenses = getCurrentMonthExpenses(expenses);
  const totalSpending = currentMonthExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );
  const remainingBudget = monthlyBudget - totalSpending;
  const budgetPercentage = monthlyBudget > 0 ? (totalSpending / monthlyBudget) * 100 : 0;
  const categoryStats = calculateCategoryStats(currentMonthExpenses, totalSpending);

  return {
    totalSpending,
    remainingBudget,
    budgetPercentage,
    categoryStats,
    expenseCount: currentMonthExpenses.length,
  };
};

/**
 * Filter expenses based on filters
 */
export const filterExpenses = (
  expenses: Expense[],
  filters: { category: ExpenseCategory | 'All'; startDate: string | null; endDate: string | null }
): Expense[] => {
  return expenses.filter(expense => {
    // Category filter
    if (filters.category !== 'All' && expense.category !== filters.category) {
      return false;
    }

    // Date range filter
    if (filters.startDate && expense.date < filters.startDate) {
      return false;
    }
    if (filters.endDate && expense.date > filters.endDate) {
      return false;
    }

    return true;
  });
};

