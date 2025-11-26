# SpaceX Launches App

A modern React application for browsing SpaceX launches - upcoming and past missions. Built with TypeScript, React Query, and Tailwind CSS.

## 🚀 Features

- **Upcoming Launches**: View upcoming SpaceX missions
- **Past Launches**: Browse historical SpaceX launches
- **Search Functionality**: Filter launches by mission name (client-side)
- **Launch Details**: Click on any launch to view detailed information in a modal
- **Responsive Design**: Beautiful, modern UI that works on all devices
- **Loading States**: Skeleton loaders for better UX
- **Error Handling**: User-friendly error messages
- **404 Page**: Custom error page for invalid routes

## 🛠️ Technologies & Tools

### Core Technologies

- **React 19.2.0** - UI library
- **TypeScript 5.9.3** - Type safety
- **Vite 7.2.4** - Build tool and dev server

### Routing

- **React Router DOM 7.9.6** - Client-side routing

### State Management & Data Fetching

- **TanStack Query (React Query) 5.90.11** - Server state management, caching, and data fetching

### HTTP Client

- **Axios 1.13.2** - HTTP client for API requests

### Styling

- **Tailwind CSS 3.4.18** - Utility-first CSS framework
- **PostCSS 8.5.6** - CSS processing
- **Autoprefixer 10.4.22** - CSS vendor prefixing

### UI Components

- **react-loading-skeleton 3.5.0** - Loading skeleton components

### Development Tools

- **ESLint 9.39.1** - Code linting
- **TypeScript ESLint 8.46.4** - TypeScript-specific linting rules

## 📋 Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js) or **yarn**

## 🔧 Installation

1. Clone the repository or navigate to the project directory:

```bash
cd my-test-app
```

2. Install dependencies:

```bash
npm install
```

## 🚦 Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is busy).

Vite will automatically reload the page when you make changes to the code.

### Build for Production

Create an optimized production build:

```bash
npm run build
```

This command will:

1. Type-check the code (`tsc -b`)
2. Build the application with Vite (`vite build`)

The production-ready files will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

This serves the built application from the `dist/` directory, allowing you to test the production build before deploying.

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## 📁 Project Structure

```
my-test-app/
├── public/                 # Static assets
├── src/
│   ├── api/               # API configuration
│   │   ├── axios.ts       # Axios instance setup
│   │   ├── spacex.ts      # SpaceX API endpoints
│   │   └── index.ts       # API exports
│   ├── components/        # React components
│   │   ├── modal/         # Modal components
│   │   │   ├── LaunchModal.tsx
│   │   │   └── index.ts
│   │   ├── skeletons/     # Skeleton loaders
│   │   │   ├── LaunchItemSkeleton.tsx
│   │   │   └── index.ts
│   │   ├── ErrorComponent.tsx
│   │   ├── Home.tsx       # Upcoming launches page
│   │   ├── LaunchItem.tsx # Launch card component
│   │   ├── LaunchList.tsx # Launch list component
│   │   ├── NotFound.tsx   # 404 page
│   │   ├── Past.tsx       # Past launches page
│   │   └── SearchBar.tsx  # Search input component
│   ├── helpers/           # Helper functions
│   │   ├── filter.ts      # Launch filtering logic
│   │   ├── format.ts      # Date and status formatting
│   │   ├── launches.ts    # Launch data enrichment
│   │   └── index.ts       # Helper exports
│   ├── hooks/             # Custom React hooks
│   │   ├── useLaunches.ts # Launch data hooks
│   │   └── index.ts
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Application entry point
│   ├── index.css          # Global styles
│   └── types.ts           # TypeScript type definitions
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── postcss.config.js      # PostCSS configuration
```

## 🔑 Key Features Implementation

### API Integration

- Base URL: `https://api.spacexdata.com/v4/`
- Endpoints used:
  - `/launches/upcoming` - Get upcoming launches
  - `/launches/past` - Get past launches
  - `/rockets/:rocket_id` - Get rocket details

### Data Enrichment

- Launches are enriched with rocket information
- Optimized to fetch unique rockets only once

### Caching Strategy

- React Query caches data for 5 minutes
- Data persists in cache when navigating between pages
- No refetching on mount if data is in cache

### Path Aliases

- `@/` alias is configured to point to `src/` directory
- Example: `import { something } from "@/helpers"`

## 🎨 Styling

The application uses Tailwind CSS for styling:

- Utility-first approach
- Responsive design
- Custom color scheme
- Consistent spacing and typography

## 📝 Scripts Summary

| Script            | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## 🌐 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ support required

## 📄 License

This project is private.

## 👤 Author

Developed as a test application for SpaceX launches browsing.
