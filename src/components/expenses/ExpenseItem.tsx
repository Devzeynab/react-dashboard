/**
 * Expense Item component for displaying individual expenses
 */

import React from 'react';
import { Expense, ExpenseCategory } from '../../types';
import { Edit2, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';

interface ExpenseItemProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

// Category color mapping for visual distinction
const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Food: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
  Transport: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  Bills: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  Shopping: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  Entertainment: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
  Healthcare: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  Education: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
  Other: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
};

export const ExpenseItem: React.FC<ExpenseItemProps> = ({
  expense,
  onEdit,
  onDelete,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {expense.title}
          </h3>
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${CATEGORY_COLORS[expense.category]}`}
          >
            {expense.category}
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
          <span className="font-medium text-gray-900 dark:text-white">
            {formatAmount(expense.amount)}
          </span>
          <span>•</span>
          <span>{formatDate(expense.date)}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 ml-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(expense)}
          className="p-2"
          title="Edit expense"
        >
          <Edit2 size={16} />
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => onDelete(expense.id)}
          className="p-2"
          title="Delete expense"
        >
          <Trash2 size={16} />
        </Button>
      </div>
    </div>
  );
};

