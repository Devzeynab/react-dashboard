/**
 * Dashboard Page - Main overview with statistics and charts
 */

import React from 'react';
import { useExpenses } from '../hooks/useExpenses';
import { useBudget } from '../hooks/useBudget';
import { calculateMonthlyStats } from '../services/statistics';
import { BudgetCard } from '../components/budget/BudgetCard';
import { CategoryChart } from '../components/charts/CategoryChart';
import { CategoryBarChart } from '../components/charts/CategoryBarChart';
import { SpendingTrendChart } from '../components/charts/SpendingTrendChart';
import { Card } from '../components/ui/Card';
import { TrendingUp, DollarSign, Receipt, AlertCircle } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { expenses, loading: expensesLoading } = useExpenses();
  const { budget, loading: budgetLoading } = useBudget();

  const loading = expensesLoading || budgetLoading;

  // Calculate statistics
  const stats = budget
    ? calculateMonthlyStats(expenses, budget.monthlyBudget)
    : null;

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Overview of your monthly spending and budget
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Spending</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                }).format(stats.totalSpending)}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <DollarSign className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Remaining Budget</p>
              <p
                className={`text-2xl font-bold mt-1 ${
                  stats.remainingBudget < 0
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-green-600 dark:text-green-400'
                }`}
              >
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                }).format(stats.remainingBudget)}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <TrendingUp className="text-green-600 dark:text-green-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Budget Used</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {stats.budgetPercentage.toFixed(1)}%
              </p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <AlertCircle className="text-orange-600 dark:text-orange-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Expenses</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {stats.expenseCount}
              </p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Receipt className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Budget Card */}
      <BudgetCard />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryChart data={stats.categoryStats} />
        <CategoryBarChart data={stats.categoryStats} />
      </div>

      <SpendingTrendChart expenses={expenses} />
    </div>
  );
};

