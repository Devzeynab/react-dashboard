/**
 * Custom React hook for fetching weather data
 * Handles loading states and errors
 */

import { useState, useEffect, useCallback } from 'react';
import { WeatherData, ForecastData } from '../types';
import { fetchWeather, fetchForecast } from '../services/api';

interface UseWeatherReturn {
  weather: WeatherData | null;
  forecast: ForecastData[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Hook to fetch and manage weather data
 * @param city - City name to fetch weather for
 * @returns Weather data, forecast, loading state, error, and refetch function
 */
export const useWeather = (city: string = 'London'): UseWeatherReturn => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch weather and forecast in parallel
      const [weatherData, forecastData] = await Promise.all([
        fetchWeather(city),
        fetchForecast(7),
      ]);
      
      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  }, [city]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    weather,
    forecast,
    loading,
    error,
    refetch: loadData,
  };
};


