/**
 * Spending Trend Chart (Line Chart) showing daily spending
 */

import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Expense } from '../../types';
import { Card } from '../ui/Card';

interface SpendingTrendChartProps {
  expenses: Expense[];
}

export const SpendingTrendChart: React.FC<SpendingTrendChartProps> = ({ expenses }) => {
  /**
   * Group expenses by date and calculate daily totals
   */
  const dailyData = useMemo(() => {
    const currentMonth = new Date();
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Initialize all days with 0
    const dailyTotals: Record<string, number> = {};
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateKey = date.toISOString().split('T')[0];
      dailyTotals[dateKey] = 0;
    }

    // Aggregate expenses by date
    expenses.forEach(expense => {
      if (dailyTotals.hasOwnProperty(expense.date)) {
        dailyTotals[expense.date] += expense.amount;
      }
    });

    // Convert to array format for chart
    return Object.entries(dailyTotals)
      .map(([date, total]) => ({
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        amount: total,
      }))
      .filter(item => item.amount > 0); // Only show days with expenses
  }, [expenses]);

  if (dailyData.length === 0) {
    return (
      <Card title="Daily Spending Trend">
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No spending data available for this month.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card title="Daily Spending Trend">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={dailyData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="date"
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip
            formatter={(value: number) =>
              new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
              }).format(value)
            }
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#3B82F6"
            strokeWidth={2}
            dot={{ fill: '#3B82F6', r: 4 }}
            name="Daily Spending"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

