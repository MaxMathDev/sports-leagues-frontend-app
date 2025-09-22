# Sports Leagues Frontend

A modern Vue.js SPA for browsing sports leagues with filtering and badge display functionality.

## Features

- **League Browsing**: Display sports leagues from TheSportsDB API
- **Search & Filter**: Search by league name and filter by sport type  
- **Badge Display**: Show season badges with intelligent fallback logic
- **Responsive Design**: Modern dark theme with Material Design
- **Caching**: API responses cached for performance
- **TypeScript**: Full type safety

## Tech Stack

- **Vue 3** - Composition API
- **Vite** - Build tool and dev server
- **Pinia** - State management
- **Vue Router** - Client-side routing
- **Axios** - HTTP client
- **TypeScript** - Type safety
- **CSS3** - Custom properties and Material Design

## Project Structure

```
src/
├── components/          # Vue components
│   ├── LeagueCard.vue   # League display with badge
│   ├── LeagueList.vue   # Grid of league cards
│   ├── SearchBar.vue    # Search input
│   └── SportFilter.vue  # Sport dropdown filter
├── services/            # API integration
│   └── api.ts          # TheSportsDB API with caching
├── stores/              # Pinia state management
│   └── leagues.ts      # League data and state
├── styles/              # Design system
│   └── tokens.css      # CSS custom properties
├── types/               # TypeScript definitions
│   └── index.ts        # League, Season, Filter interfaces
├── utils/               # Utility functions
│   ├── badgeUtils.ts   # Badge processing logic
│   └── index.ts        # Utility exports
├── views/               # Page components
│   └── LeaguesView.vue # Main application view
├── router/              # Vue Router configuration
│   └── index.ts        # Route definitions
├── App.vue             # Root component
├── main.ts             # Application entry point
└── style.css           # Global styles
```

## Getting Started

### Prerequisites
- Node.js 16+
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## API Integration

- **All Leagues**: `https://www.thesportsdb.com/api/v1/json/3/all_leagues.php`
- **Season Badges**: `https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=1&id=<leagueId>`

## Badge Logic

Intelligent badge loading with priority:
1. **Latest Season**: Most recent season's badge based on year extraction
2. **Fallback**: Any available badge if latest has none
3. **Year Parsing**: Handles formats like "2023", "2023-24", "Season 2023"
4. **Validation**: Ensures valid badge URLs
5. **Caching**: Avoids repeated API calls

## AI Tools Documentation

This project was developed with AI assistance. See [AIusage.md](./AIusage.md) for details.

## License

ISC