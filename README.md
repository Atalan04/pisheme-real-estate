# HomeFinder — Real Estate Marketplace

A modern, responsive real estate marketplace built with React and TypeScript.

The goal of this project is to build a production-style frontend application inspired by platforms like Zillow and Airbnb, focusing on frontend architecture, state management, data fetching, reusable components, and user experience.

## 1. Project Overview

HomeFinder allows users to explore properties, search and filter listings, view property details, save favorites, compare properties, and contact real estate agents.

**Project Scope:** Frontend Only

No custom backend or database development is included. Property and agent data will be provided through local JSON files, simulating API responses.

## 2. Tech Stack

| Technology           | Purpose                                              |
| -------------------- | ---------------------------------------------------- |
| React 19             | UI Development                                       |
| TypeScript           | Static Typing                                        |
| Vite                 | Development & Build Tool                             |
| React Router         | Routing & Navigation                                 |
| Redux Toolkit        | Global Client State Management                       |
| TanStack React Query | Server-State Simulation, Caching & Request Lifecycle |
| Axios                | HTTP Requests                                        |
| Tailwind CSS         | Styling & Responsive Design                          |
| React Hook Form      | Form Management                                      |
| Zod                  | Form Validation                                      |
| Lucide React         | Icons                                                |
| Git & GitHub         | Version Control                                      |

## 3. Features

### Home Page

- Hero section
- Property search
- Featured properties
- Property categories
- Responsive navigation

### Properties Page

- Display property listings
- Search by title, city, and community
- Filter by city
- Filter by price range
- Filter by property type
- Filter by sale or rent
- Filter by bedrooms
- Sort by price and date
- Pagination
- URL-based filter state

### Property Details Page

- Dynamic property routes
- Property information
- Image gallery
- Property specifications
- Amenities and features
- Agent information
- Contact agent form
- Add/remove favorites

### Favorites Page

- Display saved properties
- Remove properties from favorites
- Persist favorites using LocalStorage

### Compare Properties

- Select properties for comparison
- Compare price, area, bedrooms, bathrooms, and property type

### Recently Viewed

- Track recently viewed properties
- Persist recently viewed IDs using LocalStorage

### About Page

- Platform introduction
- Company information

### Contact Page

- Contact form
- Form validation
- Success and error feedback

## 4. Data Models

### Property

| Field        | Type     |
| ------------ | -------- |
| id           | string   |
| title        | string   |
| description  | string   |
| price        | number   |
| currency     | string   |
| purpose      | string   |
| propertyType | string   |
| bedrooms     | number   |
| bathrooms    | number   |
| area         | number   |
| areaUnit     | string   |
| city         | string   |
| community    | string   |
| address      | string   |
| latitude     | number   |
| longitude    | number   |
| images       | string[] |
| features     | string[] |
| furnishing   | string   |
| status       | string   |
| featured     | boolean  |
| agentId      | string   |
| createdAt    | string   |
| updatedAt    | string   |

### Agent

| Field      | Type     |
| ---------- | -------- |
| id         | string   |
| name       | string   |
| email      | string   |
| phone      | string   |
| avatar     | string   |
| agency     | string   |
| experience | number   |
| languages  | string[] |

### Contact Request

| Field      | Type   |
| ---------- | ------ |
| id         | string |
| propertyId | string |
| name       | string |
| email      | string |
| phone      | string |
| message    | string |
| createdAt  | string |

## 5. Data Source & API Strategy

Property and agent data will be stored in local JSON files.

Example:

```text
public/
└── data/
    ├── properties.json
    └── agents.json
```

Axios will be used to retrieve the local JSON files, while TanStack React Query will handle:

- Data fetching
- Caching
- Loading states
- Error states
- Refetching

The frontend will follow an API-style service architecture to allow future integration with a real backend without major changes to the UI.

### Planned API Contracts

| Method | Endpoint          | Description                                        |
| ------ | ----------------- | -------------------------------------------------- |
| GET    | /properties       | Get all properties                                 |
| GET    | /properties/:id   | Get property details                               |
| GET    | /agents/:id       | Get agent details                                  |
| POST   | /contact-requests | Submit contact request (simulated on the frontend) |

These are frontend API contracts. No actual backend endpoints will be developed in this project. The GET requests will be simulated using local JSON data. Contact form submission will be simulated on the frontend.

## 6. State Management Strategy

The project separates server state, client state, URL state, and persistent browser state.

### Redux Toolkit — Client State

Redux Toolkit will manage shared client-side state that users can change through the interface:

- Favorites
- Property comparison
- Shared UI state, when needed

Redux Toolkit will be configured with a central store and feature-based slices.

### TanStack React Query — Server-State Simulation

TanStack React Query will manage data loaded from local JSON files:

- Property listings
- Property details
- Agent information
- Caching and request lifecycle
- Loading and error states

React Query will be the source of truth for fetched property and agent data. The same fetched data will not be duplicated in Redux.

### URL Search Parameters — Shareable Listing State

URL parameters will represent listing state that should be shareable and restorable through navigation:

- City
- Minimum price
- Maximum price
- Property type
- Purpose
- Bedrooms
- Sorting
- Pagination

Example:

```text
/properties?city=dubai&minPrice=100000&maxPrice=500000&propertyType=apartment&page=1
```

### LocalStorage — Persistent Client Data

LocalStorage will persist selected client-side data across browser sessions:

- Favorites
- Recently viewed property IDs
- Optional comparison state

Redux will manage the in-memory client state; persistence logic will synchronize the selected Redux state with LocalStorage.

## 7. Project Roadmap

### Milestone 1 — Project Setup

- Initialize React + TypeScript with Vite ✔️
- Install and configure dependencies 
- Configure Tailwind CSS ✔️
- Configure React Router  ✔️
- Set up the project folder structure ✔️
- Configure the Redux Toolkit store and typed hooks ✔️
- Configure TanStack React Query provider ✔️

### Milestone 2 — UI Development

- Build shared layout
- Create Header and Footer
- Create reusable Property Card
- Build Home Page
- Build Properties Page
- Build Property Details layout
- Build Favorites Page
- Build About and Contact Pages
- Implement responsive layouts

### Milestone 3 — Data Layer

- Define TypeScript interfaces
- Prepare local JSON datasets
- Configure Axios instance
- Create property and agent service functions
- Implement React Query hooks
- Implement loading, error, and empty states

### Milestone 4 — Search & Filtering

- Implement search functionality
- Implement price filters
- Implement city and property type filters
- Implement sale/rent filtering
- Implement sorting
- Implement pagination
- Synchronize filters with URL parameters
- Implement debounced search

### Milestone 5 — Redux Toolkit Features

- Create and configure the Redux store
- Implement Favorites Slice
- Implement Compare Properties Slice
- Add persistence for relevant state using LocalStorage
- Synchronize UI components with Redux state
- Test state updates and persistence

### Milestone 6 — Property Details & Forms

- Implement dynamic property routes
- Display property details
- Implement image gallery
- Display agent information
- Implement Contact Agent form
- Integrate React Hook Form and Zod
- Implement validation and submission feedback

### Milestone 7 — Additional Features

- Implement Recently Viewed Properties
- Complete Compare Properties experience
- Improve user experience
- Handle edge cases

### Milestone 8 — Optimization & Testing

- Test responsive layouts
- Review component rendering and performance
- Clean up and refactor code
- Improve error handling
- Perform functional testing
- Improve accessibility

### Milestone 9 — Deployment

- Prepare production build
- Deploy to Vercel
- Configure GitHub repository
- Complete project documentation
- Add screenshots and live demo links

## 8. Project Folder Structure

The project follows a feature-based architecture. Feature-specific components, hooks, services, types, and Redux slices live close to the feature they belong to. Shared components and application-level configuration remain separate.

HomeFinder/
│
├── public/
│ ├── data/
│ │ ├── properties.json
│ │ └── agents.json
│ │
│ └── images/
│
├── src/
│ │
│ ├── app/
│ │ ├── store.ts
│ │ ├── router.tsx
│ │ └── providers.tsx
│ │
│ │
│ ├── assets/
│ │ ├── icons/
│ │ └── styles/
│ │
│ ├── components/
│ │ ├── common/
│ │ │ ├── Button.tsx
│ │ │ ├── Input.tsx
│ │ │ ├── Select.tsx
│ │ │ ├── Badge.tsx
│ │ │ └── Loader.tsx
│ │ │
│ │ ├── layout/
│ │ │ ├── Header.tsx
│ │ │ ├── Footer.tsx
│ │ │ └── Container.tsx
│ │ 
│ │ 
│ │ 
│ │
│ ├── features/
│ │ │
│ │ ├── properties/
│ │ │ ├── components/
│ │ │ │ ├── PropertyCard.tsx
│ │ │ │ ├── PropertyGrid.tsx
│ │ │ │ ├── PropertyGallery.tsx
│ │ │ │ ├── PropertyFeatures.tsx
│ │ │ │ ├── PropertyFilters.tsx
│ │ │ │ └── PropertyMap.tsx
│ │ │ │
│ │ │ ├── hooks/
│ │ │ │ ├── useProperties.ts
│ │ │ │ └── useProperty.ts
│ │ │ │
│ │ │ ├── services/
│ │ │ │ └── propertyService.ts
│ │ │ │
│ │ │ └── types/
│ │ │ └── property.ts
│ │ │
│ │ ├── favorites/
│ │ │ ├── components/
│ │ │ │ └── FavoritesList.tsx
│ │ │ │
│ │ │ └── favoritesSlice.ts
│ │ │
│ │ ├── compare/
│ │ │ ├── components/
│ │ │ │ ├── CompareList.tsx
│ │ │ │ └── CompareTable.tsx
│ │ │ │
│ │ │ └── compareSlice.ts
│ │ │
│ │ ├── contact/
│ │ │ ├── components/
│ │ │ │ └── ContactForm.tsx
│ │ │ │
│ │ │ └── services/
│ │ │ └── contactService.ts
│ │ │
│ │ ├── agents/
│ │ │ ├── components/
│ │ │ │ ├── AgentCard.tsx
│ │ │ │ └── AgentList.tsx
│ │ │ │
│ │ │ ├── services/
│ │ │ │ └── agentService.ts
│ │ │ │
│ │ │ └── types/
│ │ │ └── agent.ts
│ │ │
│ │ └── recentlyViewed/
│ │ ├── components/
│ │ │ └── RecentlyViewedList.tsx
│ │ │
│ │ └── recentlyViewedSlice.ts
│ │
│ ├── pages/
│ │ ├── HomePage.tsx
│ │ ├── PropertiesPage.tsx
│ │ ├── PropertyDetailsPage.tsx
│ │ ├── FavoritesPage.tsx
│ │ ├── ComparePage.tsx
│ │ ├── AgentsPage.tsx
│ │ ├── AboutPage.tsx
│ │ ├── ContactPage.tsx
│ │ └── NotFoundPage.tsx
│ │
│ ├── services/
│ │ └── axios.ts
│ │
│ ├── hooks/
│ │
│ ├── types/
│ │ └── common.ts
│ │
│ ├── utils/
│ │ ├── formatCurrency.ts
│ │ ├── formatArea.ts
│ │ └── localStorage.ts

## 9. Frontend Development Principles

- Use reusable and maintainable components.
- Follow feature-based architecture.
- Keep business logic separate from UI components.
- Keep feature-specific logic close to its feature.
- Use custom hooks for reusable React logic.
- Use utility functions for pure JavaScript operations.
- Avoid unnecessary global state.
- Do not duplicate server state between React Query and Redux.
- Keep URL state synchronized with listing filters.
- Use TypeScript for reliable data structures.
- Handle loading, error, and empty states consistently.
- Follow responsive design principles.
- Write clean, readable, and maintainable code.

## 10. Project Objectives

By completing this project, the goal is to demonstrate practical knowledge of:

- React and TypeScript
- React Router and Dynamic Routing
- Redux Toolkit and Global State Management
- TanStack React Query and Data Fetching
- Axios and API-Style Service Architecture
- Custom Hooks
- JavaScript Array Methods and Data Manipulation
- Search, Filtering, Sorting, and Pagination
- Form Handling and Validation
- Feature-Based Component Architecture
- Responsive UI Development
- Git and GitHub
- Frontend Application Architecture

---

**Project Type:** Portfolio Project  
**Development Focus:** Frontend Engineering  
**Backend:** Not Included  
**Data Source:** Local JSON / Mock API  
**Deployment:** Vercel
