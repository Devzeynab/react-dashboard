/**
 * Expenses Page - List and manage expenses
 */

import React, { useState } from 'react';
import { useExpenses } from '../hooks/useExpenses';
import { Expense } from '../types';
import { ExpenseList } from '../components/expenses/ExpenseList';
import { ExpenseForm } from '../components/expenses/ExpenseForm';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { Plus } from 'lucide-react';

export const Expenses: React.FC = () => {
  const { expenses, addExpense, updateExpense, deleteExpense, loading } = useExpenses();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handle form submission (add or update)
   */
  const handleSubmit = async (expenseData: Omit<Expense, 'id' | 'createdAt'>) => {
    setIsSubmitting(true);
    try {
      if (editingExpense) {
        await updateExpense(editingExpense.id, expenseData);
      } else {
        await addExpense(expenseData);
      }
      setIsModalOpen(false);
      setEditingExpense(undefined);
    } catch (error) {
      console.error('Failed to save expense:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Handle edit button click
   */
  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  };

  /**
   * Handle delete button click
   */
  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await deleteExpense(id);
      } catch (error) {
        console.error('Failed to delete expense:', error);
      }
    }
  };

  /**
   * Open modal for adding new expense
   */
  const handleAddClick = () => {
    setEditingExpense(undefined);
    setIsModalOpen(true);
  };

  /**
   * Close modal and reset state
   */
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingExpense(undefined);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Expenses</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your expenses and track your spending
          </p>
        </div>
        <Button variant="primary" onClick={handleAddClick}>
          <Plus size={20} className="mr-2" />
          Add Expense
        </Button>
      </div>

      {/* Expense List */}
      <ExpenseList
        expenses={expenses}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isLoading={loading}
      />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingExpense ? 'Edit Expense' : 'Add New Expense'}
        size="md"
      >
        <ExpenseForm
          expense={editingExpense}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          isLoading={isSubmitting}
        />
      </Modal>
    </div>
  );
};

