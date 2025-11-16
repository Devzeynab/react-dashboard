/**
 * API Service for fetching weather data
 * Using OpenWeatherMap API (free tier - no API key required for demo)
 * In production, you would use your own API key
 */

import { WeatherData, ForecastData } from '../types';

// OpenWeatherMap API endpoint (using a free public endpoint for demo)
// Note: In production, use your own API key from https://openweathermap.org/api
const WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5';
const API_KEY = 'demo_key'; // Replace with your API key

/**
 * Fetch current weather for a specific city
 * @param city - City name
 * @returns Promise with weather data
 */
export const fetchWeather = async (city: string = 'London'): Promise<WeatherData> => {
  try {
    // For demo purposes, we'll use mock data since API key is required
    // In production, replace this with actual API call:
    // const response = await fetch(
    //   `${WEATHER_API_BASE}/weather?q=${city}&appid=${API_KEY}&units=metric`
    // );
    // if (!response.ok) throw new Error('Failed to fetch weather');
    // return await response.json();

    // Mock data for demonstration
    return mockWeatherData(city);
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};

/**
 * Generate mock forecast data for charts
 * @param days - Number of days to generate
 * @returns Array of forecast data
 */
export const fetchForecast = async (days: number = 7): Promise<ForecastData[]> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Generate mock forecast data
    const forecast: ForecastData[] = [];
    const baseTemp = 20;
    const baseHumidity = 60;
    const basePressure = 1013;

    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      
      forecast.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        temperature: Math.round(baseTemp + (Math.random() * 10 - 5)),
        humidity: Math.round(baseHumidity + (Math.random() * 20 - 10)),
        pressure: Math.round(basePressure + (Math.random() * 20 - 10)),
      });
    }

    return forecast;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
};

/**
 * Mock weather data generator
 * @param city - City name
 * @returns Mock weather data
 */
const mockWeatherData = (city: string): WeatherData => {
  const baseTemp = 15 + Math.random() * 15; // Random temp between 15-30°C
  
  return {
    name: city,
    main: {
      temp: Math.round(baseTemp * 10) / 10,
      feels_like: Math.round((baseTemp - 2) * 10) / 10,
      temp_min: Math.round((baseTemp - 5) * 10) / 10,
      temp_max: Math.round((baseTemp + 5) * 10) / 10,
      pressure: Math.round(1013 + (Math.random() * 20 - 10)),
      humidity: Math.round(50 + (Math.random() * 30)),
    },
    weather: [
      {
        main: ['Clear', 'Clouds', 'Rain', 'Sunny'][Math.floor(Math.random() * 4)],
        description: 'partly cloudy',
        icon: '02d',
      },
    ],
    wind: {
      speed: Math.round((Math.random() * 10) * 10) / 10,
      deg: Math.round(Math.random() * 360),
    },
    dt: Math.floor(Date.now() / 1000),
  };
};

