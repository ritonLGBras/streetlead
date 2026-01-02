# StreetLead Frontend - MVP Week 1

Mobile-responsive web application for sales reps to find and manage restaurant leads.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app will open at http://localhost:3001 (or 3000 if port 3000 is available)

**No backend or configuration needed!** The app works immediately with demo data.

## Features

### ✅ Onboarding Flow
- 2-step product creation wizard
- Upload product images
- Define targeting criteria (restaurant types, price ranges, keywords)

### 🏠 Home Page
- Product library with visual cards
- Quick access to generate new lists
- Recent routings history
- Easy navigation to all features

### 🎯 Generate List
- 3-step wizard:
  1. Select product(s) to sell
  2. Define location & starting point for route optimization
  3. Add optional focus criteria
- AI-powered restaurant recommendations

### 📍 Routing View
- Optimized list of restaurants ranked by score
- Progress tracking (visited vs. total)
- Conversion statistics
- Click any restaurant for details

### 📝 Restaurant Detail
- Full restaurant information
- AI-generated sales arguments (top 3 recommendations)
- Visit logging:
  - Add notes during/after visit
  - Mark outcome (converted/not converted/follow-up)
  - Track units sold

### 📦 Product Management
- View all products in library
- Add/edit/delete products
- Upload product images
- Manage targeting constraints

### 📊 My Routings
- View all saved routings
- Track progress and conversions
- Quick access to past lists

## Tech Stack

- **React** (Create React App)
- **Ant Design** - UI component library
- **React Router** - Routing
- **Axios** - API calls
- **LocalStorage** - Offline data persistence

## Project Structure

```
src/
├── components/        # Reusable components
│   └── Layout.js      # Main layout wrapper
├── pages/            # Main pages
│   ├── Onboarding.js
│   ├── Home.js
│   ├── GenerateList.js
│   ├── RoutingView.js
│   ├── RestaurantDetail.js
│   ├── MyRoutings.js
│   └── ProductManagement.js
├── services/         # API calls
│   └── api.js
├── context/          # State management
│   └── AppContext.js
├── App.js            # Main app with routing
└── index.js          # Entry point
```

## Design

- **Mobile-first** responsive design
- **Color palette**: Warm orange (#ff9a56, #ff6b35)
- **Minimalist** UI with clear CTAs
- **Large touch targets** for mobile (48px buttons)

## State Management

Uses React Context API for:
- Products library
- Saved routings
- Onboarding status
- LocalStorage persistence

## Demo Mode (No Backend Required)

**This app works completely standalone without a backend!**

The app includes rich demo data for two product examples:
- **Papi Maté** (10 hipster cafés/bars in Paris 9th)
- **Du Breton Bacon** (10 gourmet restaurants in Paris 9th)

When you create a product and generate a list, the app automatically uses realistic mock restaurant data with:
- AI-generated sales arguments
- Full restaurant details (ratings, traffic, social media)
- Decision maker information
- Visit tracking and conversion stats

**Optional Backend**: If you want to connect a real backend in the future, configure `REACT_APP_API_URL` in `.env`. The app will seamlessly switch to using real API data.

## Building for Production

```bash
npm run build
```

Builds the app for production to the `build` folder.

## MVP Philosophy

This is a **Week 1 MVP** focused on:
- ✅ Speed to market
- ✅ User validation
- ✅ Core value proposition
- ❌ NOT production-ready (no tests, basic error handling)

---

**Built with ❤️ for sales teams on the ground**
