/**
 * Expense List component with filtering capabilities
 */

import React, { useState, useMemo } from 'react';
import { Expense, ExpenseCategory, ExpenseFilters } from '../../types';
import { ExpenseItem } from './ExpenseItem';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Filter, X } from 'lucide-react';
import { filterExpenses } from '../../services/statistics';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

const CATEGORIES: (ExpenseCategory | 'All')[] = [
  'All',
  'Food',
  'Transport',
  'Bills',
  'Shopping',
  'Entertainment',
  'Healthcare',
  'Education',
  'Other',
];

export const ExpenseList: React.FC<ExpenseListProps> = ({
  expenses,
  onEdit,
  onDelete,
  isLoading = false,
}) => {
  const [filters, setFilters] = useState<ExpenseFilters>({
    category: 'All',
    startDate: null,
    endDate: null,
  });
  const [showFilters, setShowFilters] = useState(false);

  /**
   * Filter expenses based on current filters
   */
  const filteredExpenses = useMemo(() => {
    return filterExpenses(expenses, filters);
  }, [expenses, filters]);

  /**
   * Clear all filters
   */
  const clearFilters = () => {
    setFilters({
      category: 'All',
      startDate: null,
      endDate: null,
    });
  };

  /**
   * Check if any filters are active
   */
  const hasActiveFilters = useMemo(() => {
    return (
      filters.category !== 'All' ||
      filters.startDate !== null ||
      filters.endDate !== null
    );
  }, [filters]);

  if (isLoading) {
    return (
      <Card>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filter Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant={showFilters ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={16} className="mr-2" />
            Filters
          </Button>
          {hasActiveFilters && (
            <Button variant="outline" size="sm" onClick={clearFilters}>
              <X size={16} className="mr-2" />
              Clear
            </Button>
          )}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Showing {filteredExpenses.length} of {expenses.length} expenses
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Category"
              value={filters.category}
              onChange={e =>
                setFilters({ ...filters, category: e.target.value as ExpenseCategory | 'All' })
              }
              options={CATEGORIES.map(cat => ({ value: cat, label: cat }))}
            />

            <Input
              label="Start Date"
              type="date"
              value={filters.startDate || ''}
              onChange={e =>
                setFilters({ ...filters, startDate: e.target.value || null })
              }
            />

            <Input
              label="End Date"
              type="date"
              value={filters.endDate || ''}
              onChange={e =>
                setFilters({ ...filters, endDate: e.target.value || null })
              }
            />
          </div>
        </Card>
      )}

      {/* Expense List */}
      {filteredExpenses.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              {expenses.length === 0
                ? 'No expenses yet. Add your first expense to get started!'
                : 'No expenses match your filters.'}
            </p>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredExpenses.map(expense => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

