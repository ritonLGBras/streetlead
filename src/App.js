import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { AppProvider, useApp } from './context/AppContext';
import Onboarding from './pages/Onboarding';
import Home from './pages/Home';
import GenerateList from './pages/GenerateList';
import RoutingView from './pages/RoutingView';
import RestaurantDetail from './pages/RestaurantDetail';
import MyRoutings from './pages/MyRoutings';
import ProductManagement from './pages/ProductManagement';
import ProductDetail from './pages/ProductDetail';
import Watchlist from './pages/Watchlist';
import './App.css';

// Protected route wrapper to check onboarding status
const ProtectedRoute = ({ children }) => {
  const { isOnboarded } = useApp();

  if (!isOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  return children;
};

// Main app router
const AppRouter = () => {
  return (
    <Routes>
      <Route path="/onboarding" element={<Onboarding />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/generate-list"
        element={
          <ProtectedRoute>
            <GenerateList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/routing/:id"
        element={
          <ProtectedRoute>
            <RoutingView />
          </ProtectedRoute>
        }
      />
      <Route
        path="/routing/:routingId/restaurant/:restaurantId"
        element={
          <ProtectedRoute>
            <RestaurantDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/routings"
        element={
          <ProtectedRoute>
            <MyRoutings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/products"
        element={
          <ProtectedRoute>
            <ProductManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/products/:id"
        element={
          <ProtectedRoute>
            <ProductDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/watchlist"
        element={
          <ProtectedRoute>
            <Watchlist />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#2D5F4F',
          colorLink: '#2D5F4F',
          colorSuccess: '#2D5F4F',
          borderRadius: 8,
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
        },
      }}
    >
      <AppProvider>
        <Router>
          <AppRouter />
        </Router>
      </AppProvider>
    </ConfigProvider>
  );
}

export default App;
