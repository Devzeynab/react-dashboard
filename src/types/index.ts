/**
 * Type definitions for the Dashboard application
 */

// Weather data types from OpenWeatherMap API
export interface WeatherData {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
    deg: number;
  };
  dt: number;
}

// Weather forecast data for hourly/daily charts
export interface ForecastData {
  date: string;
  temperature: number;
  humidity: number;
  pressure: number;
}

// Chart data point type
export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

// Navigation menu item type
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  active?: boolean;
}

// Dashboard stats card data
export interface StatCard {
  title: string;
  value: string | number;
  change: number;
  changeType: 'increase' | 'decrease';
  icon: string;
}

