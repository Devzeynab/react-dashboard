/**
 * Main Dashboard Component
 * Orchestrates all dashboard elements: stats, charts, and data
 */

import React from 'react';
import { useWeather } from '../hooks/useWeather';
import { LineChart } from './charts/LineChart';
import { BarChart } from './charts/BarChart';
import { PieChart } from './charts/PieChart';
import { StatCard } from './StatCard';
import { Thermometer, Droplets, Gauge, Wind } from 'lucide-react';

/**
 * Main dashboard component displaying weather data and analytics
 */
export const Dashboard: React.FC = () => {
  const { weather, forecast, loading, error } = useWeather('London');

  // Show loading state
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary-600 border-r-transparent"></div>
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error || !weather) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="rounded-lg bg-red-50 p-6 text-center">
          <p className="text-red-600">Error: {error || 'Failed to load weather data'}</p>
        </div>
      </div>
    );
  }

  // Prepare pie chart data (simulating weather condition distribution)
  const pieChartData = [
    { name: 'Clear', value: 35, color: '#0ea5e9' },
    { name: 'Clouds', value: 30, color: '#94a3b8' },
    { name: 'Rain', value: 25, color: '#3b82f6' },
    { name: 'Sunny', value: 10, color: '#fbbf24' },
  ];

  return (
    <div className="p-6">
      {/* Welcome Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-gray-600">
          Weather data for {weather.name}
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Temperature"
          value={`${weather.main.temp}°C`}
          change={5.2}
          changeType="increase"
          icon={Thermometer}
          iconColor="text-red-600"
        />
        <StatCard
          title="Humidity"
          value={`${weather.main.humidity}%`}
          change={-2.1}
          changeType="decrease"
          icon={Droplets}
          iconColor="text-blue-600"
        />
        <StatCard
          title="Pressure"
          value={`${weather.main.pressure} hPa`}
          change={1.5}
          changeType="increase"
          icon={Gauge}
          iconColor="text-green-600"
        />
        <StatCard
          title="Wind Speed"
          value={`${weather.wind.speed} m/s`}
          change={-3.4}
          changeType="decrease"
          icon={Wind}
          iconColor="text-gray-600"
        />
      </div>

      {/* Charts Grid */}
      <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Line Chart */}
        <LineChart data={forecast} title="7-Day Temperature Forecast" />

        {/* Bar Chart */}
        <BarChart data={forecast} title="7-Day Humidity Forecast" />
      </div>

      {/* Pie Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PieChart data={pieChartData} title="Weather Condition Distribution" />

        {/* Additional Info Card */}
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-gray-800">Current Weather Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600">Condition</span>
              <span className="font-medium text-gray-900">{weather.weather[0].main}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600">Description</span>
              <span className="font-medium text-gray-900 capitalize">
                {weather.weather[0].description}
              </span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600">Feels Like</span>
              <span className="font-medium text-gray-900">{weather.main.feels_like}°C</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600">Min / Max</span>
              <span className="font-medium text-gray-900">
                {weather.main.temp_min}°C / {weather.main.temp_max}°C
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Wind Direction</span>
              <span className="font-medium text-gray-900">{weather.wind.deg}°</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

