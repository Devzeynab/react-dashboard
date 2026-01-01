# Interactive Dashboard

A modern, responsive React dashboard application built with TypeScript, Tailwind CSS, and Recharts.

## Features

- ✅ **Modern UI/UX** - Clean and intuitive interface
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Interactive Charts** - Line, Bar, and Pie charts using Recharts
- ✅ **Real-time Data** - Weather API integration (mock data for demo)
- ✅ **Sidebar Navigation** - Easy navigation between sections
- ✅ **Top Navbar** - Search and user actions
- ✅ **TypeScript** - Fully typed for better developer experience
- ✅ **Tailwind CSS** - Utility-first CSS framework

## Project Structure

```
react-dashboard/
├── src/
│   ├── components/          # React components
│   │   ├── charts/         # Chart components (Line, Bar, Pie)
│   │   ├── Sidebar.tsx     # Sidebar navigation
│   │   ├── Navbar.tsx      # Top navigation bar
│   │   ├── Dashboard.tsx   # Main dashboard component
│   │   └── StatCard.tsx    # Statistics card component
│   ├── hooks/              # Custom React hooks
│   │   └── useWeather.ts   # Weather data fetching hook
│   ├── services/           # API services
│   │   └── api.ts          # Weather API service
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts        # Type interfaces
│   ├── App.tsx             # Root component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles with Tailwind
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── postcss.config.js       # PostCSS configuration
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd react-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **Recharts** - Chart library
- **Lucide React** - Icon library

## API Integration

The dashboard currently uses mock weather data for demonstration purposes. To integrate with a real API:

1. Sign up for an API key at [OpenWeatherMap](https://openweathermap.org/api)
2. Update `src/services/api.ts` with your API key
3. Uncomment the actual API call code and remove mock data

## Customization

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      },
    },
  },
}
```

### Adding New Charts

1. Create a new component in `src/components/charts/`
2. Import and use it in `Dashboard.tsx`
3. Follow the existing chart component patterns

### Adding Navigation Items

Edit the `navItems` array in `src/components/Sidebar.tsx`:

```typescript
const navItems: NavItem[] = [
  { id: 'new-item', label: 'New Item', icon: 'icon-name' },
  // ...
];
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.





