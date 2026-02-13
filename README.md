# Product Catalog - React Native App

A professional, cross-platform product catalog application built with React Native SDK 54, showcasing clean architecture, responsive design, and performance optimization. The app fetches product data from FakeStore API and displays it with advanced filtering, search, and pagination capabilities.

## Features

- **Product Listing**: Grid/list view with images, titles, prices, and ratings
- **Search Functionality**: Real-time search across product titles and descriptions
- **Category Filtering**: Filter products by categories with "All" option
- **Product Details**: Comprehensive product information screen
- **Responsive Design**: Optimized for both mobile and web platforms
- **Performance Optimized**: FlatList with proper pagination and rendering optimization
- **Clean Architecture**: Separation of concerns with services, components, hooks, and utilities

## Project Structure

```
├── app/                            # Expo Router directory (File-based routing)
│   ├── (tabs)/                     # Tab-based navigation (Not in use)
│   │   ├── index.tsx               # Main products listing (Home tab) (Not in use)
│   │   └── explore.tsx             # Explore/Search screen (Not in use)
│   ├── product/                    # Dynamic routes
│   │   └── [id].tsx                # Product detail screen
│   ├── _layout.tsx                 # Root layout configuration
│   └── index.tsx                   # Index File
├── assets/                         # Static assets (images, fonts, etc.)
├── components/                     # Reusable UI components
│   ├── ui/                         # Base UI primitives
│   ├── ProductCard.tsx             # Product display card
│   ├── ErrorBoundary.tsx           # Error Boundary component
│   ├── LoadingSpinner.tsx          # Loading Spinner component
│   ├── SearchBar.tsx               # Search input component
│   └── CategoryFilter.tsx          # Category filter component
├── constants/                      # App constants (theme, colors, etc.)
├── hooks/                          # Custom React hooks
│   └── useProducts.ts              # Hook for product data fetching
├── lib/                            # Libraries and shared configurations
├── services/                       # API services
│   └── productService.ts           # FakeStore API integration
├── utils/                          # Helper functions and utilities
└── README.md                       # Project documentation
```

## Architecture Decisions

### 1. Service Layer (Singleton Pattern)
- **File**: `services/productService.ts`
- **Purpose**: Centralized API communication
- **Benefits**:
- Single source of truth for API calls
- Built-in caching to reduce redundant requests
- Error handling centralized
- Easy to mock for testing

### 2. Custom Hooks
- **File**: `hooks/useProducts.ts`
- **Approach**: React hooks for state management
- **Benefits**:
- Reusable logic across components
- Cleaner component code
- Easy to test independently

### 3. Utility Functions
- **File**: `utils/searchUtils.ts`
- **Functions**:
- `searchProducts()`: Filters by title and description
- `filterByCategory()`: Category-based filtering
- `sortProducts()`: Sorting by price, title, or rating
- **Benefits**: Pure functions, testable, reusable

### 4. Theme System
- **File**: `lib/theme.ts`
- **Includes**: Colors, spacing, typography, shadows, border radius
- **Benefits**: Consistent UI, easy theming, single point of style management

### 5. Component Composition
- Small, focused components with single responsibilities
- Reusable ProductCard across different contexts
- Dedicated components for LoadingSpinner and ErrorBoundary

## API Integration

### Data Source
- **Endpoint**: https://fakestoreapi.com
- **Endpoints Used**:
- `GET /products` - Fetch all products
- `GET /products/:id` - Fetch single product
- `GET /products/categories` - Fetch all categories
- `GET /products/category/:category` - Fetch products by category

### Caching Strategy
The `productService` implements a simple caching mechanism:
- All API responses are cached in memory
- Repeated requests return cached data instantly
- Cache can be cleared manually with `productService.clearCache()`

### Error Handling
- Try-catch blocks in all async operations
- User-friendly error messages
- Retry mechanism in ErrorBoundary component

## Performance Optimizations

### 1. FlatList Optimization
```tsx
<FlatList
removeClippedSubviews={true}           // Remove off-screen items
maxToRenderPerBatch={10}               // Render 10 items per batch
updateCellsBatchingPeriod={50}         // Update every 50ms
initialNumToRender={10}                // Initial render count
key={webColumns}                       // Re-render on columns change
/>
```

### 2. Memoization
- `useMemo` for filtered products to prevent unnecessary recalculations
- Memoized hook dependencies prevent infinite loops

### 3. Image Handling
- Images are lazy-loaded by FlatList
- `resizeMode="contain"` prevents distortion
- Image URI validation before rendering

### 4. Search & Filter Optimization
- Debounced search input (can be added if needed)
- Efficient array operations
- Pure functions for transformations

### 5. Memory Management
- Component unmounting cleanup
- No memory leaks from event listeners
- Proper state cleanup in useEffect

## Responsive Design

### Mobile (Single Column)
- Full-width product cards
- Touch-friendly spacing and buttons
- Safe area consideration

### Web (Two Columns)
```tsx
const webColumns = theme.isWeb ? 2 : 1;
// Automatically adjusts layout based on platform
```

- Side-by-side product cards
- Wider spacing for pointer interactions
- Optimized for desktop screens

### Cross-Platform Compatibility
- `Platform.OS` detection for platform-specific styles
- React Native Web compatibility
- Responsive spacing and typography

## User Experience

### Navigation
- Stack navigation with smooth animations
- Back button on detail screen
- Clear visual hierarchy

### Loading States
- ActivityIndicator during data fetching
- Skeleton loader would be future enhancement

### Error States
- User-friendly error messages
- Retry button for failed operations
- Graceful degradation

### Visual Design
- Professional color palette
- Clear typography hierarchy
- Consistent spacing and shadows
- Category badges and ratings
- Price emphasis with bold typography

## How to Run

### Development
1. Clone the Repo
2. Install dependencies (npm install)
3. Run the app locally (npm run web)

## Code Quality

- **Modular Structure**: Easy to maintain and extend
- **Type Safety**: TypeScript for compile-time checks
- **Reusable Components**: DRY principle applied
- **Clean Code**: Meaningful names, proper documentation
- **Error Handling**: Comprehensive error management
- **Performance**: Optimized rendering and data fetching

## Browser/Platform Support

- **Mobile**: iOS (React Native)
- **Mobile**: Android (React Native)
- **Web**: Chrome, Firefox, Safari, Edge (React Native Web)

## Development Notes

### Adding New Features
1. Create new components in `components/`
2. Add business logic in `services/` or `utils/`
3. Create hooks in `hooks/` if needed
4. Update screens accordingly

### Debugging
- Use React DevTools for component inspection
- Network tab for API debugging
- Theme values centralized for quick tweaking

## License

This project is part of the a0 managed runtime environment.
