import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

// Default demo products
const DEFAULT_PRODUCTS = [
  {
    id: 1000001,
    name: 'Papi Maté',
    description: 'Soda énergisant à base de maté. Naturel, pétillant et légèrement insolent, Papi Maté est la boisson qui sourit à ta journée. Faible en calories, sans alcool, et enrichi en maté pour un boost d\'énergie naturel. Parfait pour les bars branchés, cafés hipster, et lieux de fête cherchant une alternative saine et énergisante à l\'alcool. Public cible : 18-35 ans, urbain, actif, soucieux de sa santé.',
    price: '2.50€',
    image: '/images/papi-mate.png',
    targetingConstraints: {
      restaurantTypes: ['cocktail-bar', 'cafe', 'brunch-spot', 'health-cafe', 'lounge'],
      priceRanges: ['€€', '€€€', '€€€€'],
      keywords: ['trendy', 'hipster', 'healthy', 'mocktails', 'party', 'social media', 'instagrammable'],
      menuCriteria: ['mocktails', 'healthy drinks', 'natural beverages', 'energy drinks', 'alternative drinks'],
      minimumRating: 4.0,
    },
    createdAt: new Date('2024-11-01').toISOString(),
  },
  {
    id: 1000002,
    name: 'Du Breton - Bacon Biologique',
    description: 'Tranches de bacon issues de porc biologique sans OGM, certifié bien-être animal. Du Breton s\'engage pour une production responsable et éthique avec des certifications bio et bien-être animal garanties. Produit premium destiné aux restaurants gastronomiques, chaînes de burgers haut de gamme, et établissements valorisant la qualité et la traçabilité des ingrédients. Idéal pour les brunches, burgers gourmet, et plats signature nécessitant un bacon d\'exception.',
    price: '12.90€/kg',
    image: '/images/du-breton-bacon.png',
    targetingConstraints: {
      restaurantTypes: ['burger-restaurant', 'brunch-cafe', 'fine-dining', 'organic-restaurant', 'hotel-restaurant'],
      priceRanges: ['€€', '€€€', '€€€€'],
      keywords: ['organic', 'bio', 'quality', 'gourmet', 'serves bacon', 'premium', 'sustainable'],
      menuCriteria: ['brunch menu', 'burgers', 'breakfast items', 'gourmet sandwiches', 'bacon dishes'],
      minimumRating: 4.2,
    },
    createdAt: new Date('2024-11-01').toISOString(),
  },
];

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [routings, setRoutings] = useState([]);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [watchlist, setWatchlist] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('streetlead_products');
    const savedRoutings = localStorage.getItem('streetlead_routings');
    const savedOnboarded = localStorage.getItem('streetlead_onboarded');
    const savedWatchlist = localStorage.getItem('streetlead_watchlist');

    if (savedProducts) {
      const parsed = JSON.parse(savedProducts);
      // Load defaults if saved products array is empty
      if (parsed.length === 0) {
        setProducts(DEFAULT_PRODUCTS);
      } else {
        setProducts(parsed);
      }
    } else {
      // Load default demo products if no products exist in localStorage
      setProducts(DEFAULT_PRODUCTS);
    }

    if (savedRoutings) {
      setRoutings(JSON.parse(savedRoutings));
    }
    if (savedOnboarded) {
      setIsOnboarded(JSON.parse(savedOnboarded));
    }
    if (savedWatchlist) {
      setWatchlist(JSON.parse(savedWatchlist));
    }
  }, []);

  // Save products to localStorage whenever they change
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('streetlead_products', JSON.stringify(products));
    }
  }, [products]);

  // Save routings to localStorage whenever they change
  useEffect(() => {
    if (routings.length > 0) {
      localStorage.setItem('streetlead_routings', JSON.stringify(routings));
    }
  }, [routings]);

  // Save onboarded status
  useEffect(() => {
    localStorage.setItem('streetlead_onboarded', JSON.stringify(isOnboarded));
  }, [isOnboarded]);

  // Save watchlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('streetlead_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    setProducts([...products, newProduct]);
    return newProduct;
  };

  const updateProduct = (productId, updatedData) => {
    setProducts(products.map(p => p.id === productId ? { ...p, ...updatedData } : p));
  };

  const deleteProduct = (productId) => {
    setProducts(products.filter(p => p.id !== productId));
  };

  const addRouting = (routing) => {
    const newRouting = {
      ...routing,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    setRoutings([newRouting, ...routings]);
    return newRouting;
  };

  const updateRouting = (routingId, updatedData) => {
    setRoutings(routings.map(r => r.id === routingId ? { ...r, ...updatedData } : r));
  };

  const completeOnboarding = () => {
    setIsOnboarded(true);
  };

  // Watchlist functions
  const toggleWatchlist = (restaurantId, isFlagged) => {
    if (isFlagged) {
      // Add to watchlist
      if (!watchlist.includes(restaurantId)) {
        setWatchlist([...watchlist, restaurantId]);
      }
    } else {
      // Remove from watchlist
      setWatchlist(watchlist.filter(id => id !== restaurantId));
    }
  };

  const addToWatchlist = (restaurantId) => {
    if (!watchlist.includes(restaurantId)) {
      setWatchlist([...watchlist, restaurantId]);
    }
  };

  const removeFromWatchlist = (restaurantId) => {
    setWatchlist(watchlist.filter(id => id !== restaurantId));
  };

  const isInWatchlist = (restaurantId) => {
    return watchlist.includes(restaurantId);
  };

  const getWatchlistCount = () => {
    return watchlist.length;
  };

  const value = {
    products,
    routings,
    isOnboarded,
    watchlist,
    addProduct,
    updateProduct,
    deleteProduct,
    addRouting,
    updateRouting,
    completeOnboarding,
    toggleWatchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    getWatchlistCount,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
