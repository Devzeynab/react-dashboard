/**
 * Budget Card component for displaying and managing monthly budget
 */

import React, { useState } from 'react';
import { useBudget } from '../../hooks/useBudget';
import { useExpenses } from '../../hooks/useExpenses';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { calculateMonthlyStats } from '../../services/statistics';
import { DollarSign, AlertTriangle, TrendingUp } from 'lucide-react';

export const BudgetCard: React.FC = () => {
  const { budget, updateBudget, loading: budgetLoading } = useBudget();
  const { expenses, loading: expensesLoading } = useExpenses();
  const [isEditing, setIsEditing] = useState(false);
  const [budgetInput, setBudgetInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const loading = budgetLoading || expensesLoading;

  // Calculate statistics
  const stats = budget
    ? calculateMonthlyStats(expenses, budget.monthlyBudget)
    : null;

  /**
   * Handle budget update
   */
  const handleSaveBudget = () => {
    const amount = parseFloat(budgetInput);
    if (isNaN(amount) || amount < 0) {
      return;
    }

    setIsSaving(true);
    try {
      updateBudget(amount);
      setIsEditing(false);
      setBudgetInput('');
    } catch (error) {
      console.error('Failed to update budget:', error);
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * Open edit modal
   */
  const handleEditClick = () => {
    if (budget) {
      setBudgetInput(budget.monthlyBudget.toString());
      setIsEditing(true);
    }
  };

  if (loading || !budget || !stats) {
    return (
      <Card>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
        </div>
      </Card>
    );
  }

  const budgetPercentage = stats.budgetPercentage;
  const isWarning = budgetPercentage >= 80 && budgetPercentage < 100;
  const isDanger = budgetPercentage >= 100;

  return (
    <>
      <Card>
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DollarSign className="text-blue-600 dark:text-blue-400" size={24} />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Monthly Budget
              </h3>
            </div>
            <Button variant="outline" size="sm" onClick={handleEditClick}>
              Edit
            </Button>
          </div>

          {/* Budget Amount */}
          <div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
              }).format(budget.monthlyBudget)}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Spent this month</span>
              <span
                className={`font-semibold ${
                  isDanger
                    ? 'text-red-600 dark:text-red-400'
                    : isWarning
                    ? 'text-orange-600 dark:text-orange-400'
                    : 'text-gray-900 dark:text-white'
                }`}
              >
                {budgetPercentage.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-300 ${
                  isDanger
                    ? 'bg-red-600'
                    : isWarning
                    ? 'bg-orange-500'
                    : 'bg-blue-600'
                }`}
                style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Spent</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                }).format(stats.totalSpending)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Remaining</p>
              <p
                className={`text-lg font-semibold ${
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
          </div>

          {/* Warnings */}
          {isDanger && (
            <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <AlertTriangle className="text-red-600 dark:text-red-400" size={20} />
              <p className="text-sm text-red-800 dark:text-red-300">
                Budget exceeded! You've spent more than your monthly budget.
              </p>
            </div>
          )}
          {isWarning && !isDanger && (
            <div className="flex items-center gap-2 p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
              <AlertTriangle className="text-orange-600 dark:text-orange-400" size={20} />
              <p className="text-sm text-orange-800 dark:text-orange-300">
                Warning: You've used {budgetPercentage.toFixed(1)}% of your budget.
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Edit Budget Modal */}
      <Modal
        isOpen={isEditing}
        onClose={() => setIsEditing(false)}
        title="Edit Monthly Budget"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setIsEditing(false)}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSaveBudget}
              isLoading={isSaving}
            >
              Save
            </Button>
          </>
        }
      >
        <Input
          label="Monthly Budget"
          type="number"
          step="0.01"
          min="0"
          value={budgetInput}
          onChange={e => setBudgetInput(e.target.value)}
          placeholder="Enter monthly budget"
        />
      </Modal>
    </>
  );
};

