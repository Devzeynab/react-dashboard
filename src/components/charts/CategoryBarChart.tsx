/**
 * Category Bar Chart showing spending by category
 */

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CategoryStats } from '../../types';
import { Card } from '../ui/Card';

interface CategoryBarChartProps {
  data: CategoryStats[];
}

export const CategoryBarChart: React.FC<CategoryBarChartProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No spending data available for this month.
          </p>
        </div>
      </Card>
    );
  }

  const chartData = data.map(item => ({
    category: item.category,
    amount: item.total,
    count: item.count,
  }));

  return (
    <Card title="Spending by Category (Bar Chart)">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="category"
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
          <Bar dataKey="amount" fill="#3B82F6" name="Total Spending" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

