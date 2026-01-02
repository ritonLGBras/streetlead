// Enhanced Mock Restaurant Data with 8 Prospect Qualification Attributes
// Real Paris 9th arrondissement restaurants for demo

// PAPI MATÉ USE CASE: Hipster energizing beverage
// Target: Trendy bars/cafés with alcohol alternatives, high traffic, party venues
export const papiMateRestaurants = [
  {
    id: 1001,
    name: 'Hypnose Cocktail Bar',
    address: '25 Rue de Trévise, 75009 Paris',
    city: 'Paris',

    // 1. Menu Analysis
    menu_items: ['signature cocktails', 'mocktails', 'premium spirits', 'craft mixology', 'aperitivo'],
    menu_categories: ['cocktail-bar', 'lounge', 'party-venue', 'after-work'],
    menu_keywords: ['craft cocktails', 'alcohol alternatives', 'mocktails', 'trendy drinks', 'party atmosphere', 'energetic vibe'],

    // 2. Network/Chain Information
    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    // 3. Traffic/Volume
    estimated_daily_customers: 320,
    peak_hours: ['18:00-23:00', '22:00-02:00'],
    average_wait_time: 30,

    // 4. Region
    proximity_to_distribution: { distance_km: 3, travel_time_minutes: 10, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 18, competitive_intensity: 'high' },
    market_maturity: 'mature',

    // 5. Social Media Following
    instagram_followers: 28500,
    facebook_followers: 12000,
    tiktok_followers: 6200,

    // 6. Customer Status
    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    // 7. Decision Maker Information
    decision_maker: {
      name: 'Alexandre Morin',
      role: 'Bar Manager',
      phone: '+33 1 48 24 05 17',
      email: 'contact@hypnose-bar.fr'
    },

    // 8. Price Sensitivity
    average_menu_price: 14,
    seating_capacity: 65,
    price_sensitivity_score: 'low',

    restaurant_type: 'cocktail-bar',
    price_range: '€€',
    google_rating: 4.4,
    review_count: 1876,
    score: 96,
    sales_arguments: [
      '🍸 Cocktail bar with established mocktail menu - Papi Maté fits perfectly as premium energizing alcohol alternative',
      '🔥 High evening traffic (320 customers/day, peak 22:00-02:00) - party crowd seeking energy boost without alcohol',
      '📱 28.5K Instagram followers in trendy 9th arrondissement - strong social presence for product buzz'
    ],
    reasoning: 'PERFECT MATCH: Trendy cocktail bar with existing mocktail offerings, massive late-night party traffic, and strong social media presence. Papi Maté solves the "energy without alcohol" need for their evening crowd.',
    notes: 'Prime cocktail bar location in heart of trendy 9th arrondissement'
  },

  {
    id: 1002,
    name: 'SLOE',
    address: '87 Rue Lafayette, 75009 Paris',
    city: 'Paris',

    menu_items: ['acai bowls', 'avocado toast', 'chia pudding', 'smoothie bowls', 'cold-pressed juices', 'protein shakes'],
    menu_categories: ['healthy-cafe', 'brunch-spot', 'wellness-food'],
    menu_keywords: ['healthy', 'organic', 'superfoods', 'instagram-worthy', 'wellness', 'natural energy', 'hipster'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 210,
    peak_hours: ['09:00-12:00', '12:30-14:30'],
    average_wait_time: 15,

    proximity_to_distribution: { distance_km: 2.5, travel_time_minutes: 8, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 14, competitive_intensity: 'medium' },
    market_maturity: 'growing',

    instagram_followers: 24300,
    facebook_followers: 8600,
    tiktok_followers: 11200,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Emma Dubois',
      role: 'Owner & Chef',
      phone: '+33 9 87 45 23 11',
      email: 'emma@sloe-paris.com'
    },

    average_menu_price: 16,
    seating_capacity: 38,
    price_sensitivity_score: 'low',

    restaurant_type: 'healthy-cafe',
    price_range: '€€',
    google_rating: 4.6,
    review_count: 923,
    score: 93,
    sales_arguments: [
      '🥑 Superfood-focused menu (açaí, avocado toast, chia) - Papi Maté aligns perfectly with health-conscious positioning',
      '📱 24.3K Instagram followers - wellness audience actively seeking natural energy alternatives',
      '✨ Menu gap: lacks energizing beverage option beyond coffee - Papi Maté fills natural energy niche'
    ],
    reasoning: 'EXCELLENT FIT: Hipster healthy café with superfood menu, strong Instagram aesthetic (24K followers), and wellness-focused customer base. Papi Maté complements existing offerings as natural energy source.',
    notes: 'Instagram-friendly healthy cafe with açaí bowl specialty'
  },

  {
    id: 1003,
    name: 'BB Blanche',
    address: 'Hôtel particulier, 75009 Paris',
    city: 'Paris',

    menu_items: ['brunch healthy premium', 'avocado toast', 'smoothie bowls', 'organic pastries', 'champagne brunch'],
    menu_categories: ['premium-brunch', 'hotel-lounge', 'instagram-venue'],
    menu_keywords: ['premium', 'healthy chic', 'instagram-worthy', 'lounge atmosphere', 'wellness', 'upscale'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 165,
    peak_hours: ['11:00-15:00', '18:00-21:00'],
    average_wait_time: 25,

    proximity_to_distribution: { distance_km: 2, travel_time_minutes: 7, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 10, competitive_intensity: 'medium' },
    market_maturity: 'mature',

    instagram_followers: 42000,
    facebook_followers: 15200,
    tiktok_followers: 8900,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Béatrice Blanc',
      role: 'Owner & Creative Director',
      phone: '+33 1 45 26 87 09',
      email: 'contact@bbblanche.paris'
    },

    average_menu_price: 28,
    seating_capacity: 55,
    price_sensitivity_score: 'very low',

    restaurant_type: 'premium-lounge',
    price_range: '€€€€',
    google_rating: 4.7,
    review_count: 1432,
    score: 91,
    sales_arguments: [
      '📱 42K Instagram followers - MASSIVE social reach in luxury wellness space',
      '💎 Premium positioning (€28 avg) supports high-margin specialty beverages like Papi Maté',
      '✨ Instagram-worthy hotel particulier venue - photogenic Papi Maté bottles amplify brand aesthetic'
    ],
    reasoning: 'STRONG MATCH: Luxury wellness venue with massive Instagram following, premium pricing power, and health-conscious clientele. Papi Maté elevates beverage menu as exclusive energizing option.',
    notes: 'Upscale Instagram-famous brunch spot in private mansion'
  },

  {
    id: 1004,
    name: 'Blondie',
    address: '40 Rue Saint-Georges, 75009 Paris',
    city: 'Paris',

    menu_items: ['specialty coffee', 'iced lattes', 'street food', 'breakfast bowls', 'craft beverages'],
    menu_categories: ['coffee-roastery', 'specialty-coffee', 'street-food', 'hipster-cafe'],
    menu_keywords: ['coffee roaster', 'specialty coffee', 'iced cafés', 'hipster', 'craft beverages', 'trendy'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 190,
    peak_hours: ['08:00-11:00', '14:00-17:00'],
    average_wait_time: 12,

    proximity_to_distribution: { distance_km: 2.8, travel_time_minutes: 9, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 16, competitive_intensity: 'high' },
    market_maturity: 'mature',

    instagram_followers: 18700,
    facebook_followers: 6200,
    tiktok_followers: 4100,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Louis Mercier',
      role: 'Owner & Head Roaster',
      phone: '+33 9 54 78 90 12',
      email: 'hello@blondie-coffee.fr'
    },

    average_menu_price: 11,
    seating_capacity: 32,
    price_sensitivity_score: 'medium',

    restaurant_type: 'specialty-coffee',
    price_range: '€€',
    google_rating: 4.5,
    review_count: 1156,
    score: 87,
    sales_arguments: [
      '☕ Coffee roastery with craft beverage focus - audience appreciates unique, quality drinks',
      '❄️ Strong iced café menu - Papi Maté offers complementary cold beverage option for variety',
      '🎨 Hipster street food vibe - trendy, experimental customers open to innovative mate soda'
    ],
    reasoning: 'GOOD FIT: Specialty coffee roastery with craft beverage expertise and hipster clientele. Papi Maté diversifies beverage menu beyond coffee while maintaining quality positioning.',
    notes: 'Independent coffee roastery with street food offerings'
  },

  {
    id: 1005,
    name: 'Bon Bouquet Café',
    address: '29 Rue de Trévise, 75009 Paris',
    city: 'Paris',

    menu_items: ['avocado toast', 'brunch bowls', 'specialty coffee', 'smoothies', 'organic pastries'],
    menu_categories: ['brunch-cafe', 'coffee-shop', 'trendy-bistro'],
    menu_keywords: ['brunch', 'coffee shop', 'hipster', 'trendy', 'avocado toast', 'instagrammable'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 175,
    peak_hours: ['10:00-14:00', '17:00-19:00'],
    average_wait_time: 18,

    proximity_to_distribution: { distance_km: 3, travel_time_minutes: 10, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 15, competitive_intensity: 'high' },
    market_maturity: 'mature',

    instagram_followers: 15800,
    facebook_followers: 5400,
    tiktok_followers: 2900,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Sophie Laurent',
      role: 'Owner',
      phone: '+33 9 82 14 56 78',
      email: 'contact@bonbouquet.paris'
    },

    average_menu_price: 15,
    seating_capacity: 42,
    price_sensitivity_score: 'low',

    restaurant_type: 'brunch-cafe',
    price_range: '€€',
    google_rating: 4.4,
    review_count: 892,
    score: 85,
    sales_arguments: [
      '🥑 Trendy brunch spot with avocado toast signature - health-conscious hipster clientele',
      '📍 Prime location Rue de Trévise - high foot traffic in trendy 9th arrondissement',
      '🌿 Smoothie menu shows openness to innovative beverages - Papi Maté fits product mix'
    ],
    reasoning: 'SOLID FIT: Hipster brunch café with trendy food menu and health-conscious positioning. Papi Maté complements existing beverage offerings as unique energizing option.',
    notes: 'Trendy brunch café known for avocado toast and Instagram vibe'
  },

  {
    id: 1006,
    name: 'Carlota',
    address: 'Rue Notre-Dame-de-Lorette, 75009 Paris',
    city: 'Paris',

    menu_items: ['brunch formulas', 'healthy bowls', 'specialty coffee', 'fresh juices', 'organic pastries'],
    menu_categories: ['coffee-shop', 'brunch-daily', 'healthy-cafe'],
    menu_keywords: ['coffee shop', 'brunch every day', 'healthy', 'instagrammable', 'fresh ingredients', 'wellness'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 195,
    peak_hours: ['09:00-12:00', '12:30-15:00'],
    average_wait_time: 20,

    proximity_to_distribution: { distance_km: 2.2, travel_time_minutes: 7, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 13, competitive_intensity: 'medium' },
    market_maturity: 'growing',

    instagram_followers: 21400,
    facebook_followers: 9100,
    tiktok_followers: 5800,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Carlota Ramirez',
      role: 'Founder & Owner',
      phone: '+33 1 48 78 32 45',
      email: 'hello@carlota-paris.com'
    },

    average_menu_price: 17,
    seating_capacity: 48,
    price_sensitivity_score: 'low',

    restaurant_type: 'healthy-cafe',
    price_range: '€€',
    google_rating: 4.6,
    review_count: 1245,
    score: 89,
    sales_arguments: [
      '🌿 Healthy positioning with daily brunch - wellness audience seeking natural energy sources',
      '📱 21.4K Instagram followers - strong social media presence for co-marketing',
      '⏰ All-week brunch (not just weekends) - consistent daily volume for product sales'
    ],
    reasoning: 'STRONG FIT: Health-focused café with daily brunch operation, strong Instagram presence, and wellness-oriented clientele. Papi Maté adds natural energy option to healthy beverage menu.',
    notes: 'Instagram-friendly healthy café with all-week brunch'
  },

  {
    id: 1007,
    name: 'Cult Coffee Shop',
    address: '75009 Paris (près Grands Boulevards)',
    city: 'Paris',

    menu_items: ['gourmet brunch', 'specialty coffee', 'craft pastries', 'savory bowls', 'organic teas'],
    menu_categories: ['trendy-cafe', 'all-day-brunch', 'specialty-coffee'],
    menu_keywords: ['brunch all day', 'trendy café', 'hipster', 'gourmet', 'craft beverages'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 220,
    peak_hours: ['10:00-14:00', '16:00-19:00'],
    average_wait_time: 22,

    proximity_to_distribution: { distance_km: 2.5, travel_time_minutes: 8, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 17, competitive_intensity: 'high' },
    market_maturity: 'mature',

    instagram_followers: 19200,
    facebook_followers: 7800,
    tiktok_followers: 4500,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Thomas Girard',
      role: 'Owner',
      phone: '+33 9 73 21 89 65',
      email: 'contact@cultcoffee.paris'
    },

    average_menu_price: 16,
    seating_capacity: 52,
    price_sensitivity_score: 'low',

    restaurant_type: 'trendy-cafe',
    price_range: '€€',
    google_rating: 4.5,
    review_count: 1087,
    score: 88,
    sales_arguments: [
      '🍴 All-day gourmet brunch - extended operating hours mean more selling opportunities',
      '☕ Specialty coffee & craft beverage focus - quality-minded customers value unique drinks',
      '📍 Near Grands Boulevards - high foot traffic touristy/business area'
    ],
    reasoning: 'STRONG FIT: Trendy all-day brunch café with gourmet positioning and craft beverage expertise. Papi Maté offers afternoon energy option beyond coffee.',
    notes: 'Hipster café with all-day gourmet brunch near Grands Boulevards'
  },

  {
    id: 1008,
    name: 'Kozy',
    address: '46 Rue Lafayette, 75009 Paris',
    city: 'Paris',

    menu_items: ['brunch formulas', 'coffee blends', 'fresh pastries', 'sandwiches', 'organic teas'],
    menu_categories: ['coffee-shop', 'brunch-cafe', 'neighborhood-spot'],
    menu_keywords: ['brunch', 'coffee shop', 'bobo', 'daily opening', 'cozy atmosphere', 'local favorite'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 155,
    peak_hours: ['08:30-11:00', '12:00-14:00'],
    average_wait_time: 15,

    proximity_to_distribution: { distance_km: 2.3, travel_time_minutes: 8, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 14, competitive_intensity: 'medium' },
    market_maturity: 'mature',

    instagram_followers: 12600,
    facebook_followers: 4800,
    tiktok_followers: 1900,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Julie Martin',
      role: 'Owner',
      phone: '+33 9 67 45 78 23',
      email: 'hello@kozy-paris.fr'
    },

    average_menu_price: 13,
    seating_capacity: 35,
    price_sensitivity_score: 'medium',

    restaurant_type: 'neighborhood-cafe',
    price_range: '€€',
    google_rating: 4.3,
    review_count: 678,
    score: 81,
    sales_arguments: [
      '📍 Rue Lafayette location - consistent neighborhood traffic + office workers',
      '⏰ Open daily - reliable consistent sales volume throughout week',
      '🏘️ Bobo clientele - educated, trendy customers open to innovative beverage options'
    ],
    reasoning: 'DECENT FIT: Neighborhood coffee shop with consistent bobo clientele and daily operation. Papi Maté provides afternoon energy option for local regulars and office workers.',
    notes: 'Cozy neighborhood café with bobo clientele on Rue Lafayette'
  },

  {
    id: 1009,
    name: 'Leandres',
    address: '78 Rue de Maubeuge, 75009 Paris',
    city: 'Paris',

    menu_items: ['arepas', 'empanadas', 'colombian brunch', 'tropical juices', 'latin pastries'],
    menu_categories: ['colombian-cuisine', 'brunch-spot', 'latin-food'],
    menu_keywords: ['colombian', 'trendy', 'original brunch', 'arepas', 'empanadas', 'exotic'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 145,
    peak_hours: ['11:00-15:00', '18:00-20:00'],
    average_wait_time: 18,

    proximity_to_distribution: { distance_km: 3.5, travel_time_minutes: 12, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 8, competitive_intensity: 'low' },
    market_maturity: 'growing',

    instagram_followers: 14500,
    facebook_followers: 8900,
    tiktok_followers: 3200,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Leandro Vargas',
      role: 'Owner & Chef',
      phone: '+33 9 81 34 67 89',
      email: 'leandro@leandres-paris.com'
    },

    average_menu_price: 14,
    seating_capacity: 38,
    price_sensitivity_score: 'medium',

    restaurant_type: 'colombian-restaurant',
    price_range: '€€',
    google_rating: 4.5,
    review_count: 567,
    score: 83,
    sales_arguments: [
      '🇨🇴 Colombian cuisine - MATE is South American! Perfect cultural fit and authentic pairing',
      '✨ Original, exotic brunch concept - adventurous diners receptive to innovative mate beverage',
      '🌴 Tropical juice menu shows openness to unique beverages from Latin America'
    ],
    reasoning: 'INTERESTING FIT: Colombian restaurant where maté (South American origin) offers authentic cultural connection. Original brunch concept attracts adventurous diners open to trying mate soda.',
    notes: 'Trendy Colombian brunch spot with arepas and empanadas'
  },

  {
    id: 1010,
    name: 'Braun Note',
    address: '31-33 Rue de Mogador, 75009 Paris',
    city: 'Paris',

    menu_items: ['weekend brunch', 'salmon toast', 'specialty coffee', 'fresh pastries', 'organic teas'],
    menu_categories: ['coffee-shop', 'brunch-weekend', 'central-cafe'],
    menu_keywords: ['brunch', 'coffee shop', 'central location', 'salmon toast', 'weekend spot'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 130,
    peak_hours: ['10:00-14:00'],
    average_wait_time: 20,

    proximity_to_distribution: { distance_km: 2.7, travel_time_minutes: 9, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 16, competitive_intensity: 'high' },
    market_maturity: 'mature',

    instagram_followers: 9800,
    facebook_followers: 3200,
    tiktok_followers: 1400,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Marc Braun',
      role: 'Owner',
      phone: '+33 9 52 78 90 34',
      email: 'contact@braunnote.fr'
    },

    average_menu_price: 15,
    seating_capacity: 40,
    price_sensitivity_score: 'medium',

    restaurant_type: 'weekend-brunch-cafe',
    price_range: '€€',
    google_rating: 4.2,
    review_count: 534,
    score: 78,
    sales_arguments: [
      '📍 Central Rue de Mogador location - near Opéra, high tourist & local traffic',
      '🍳 Weekend brunch focus - concentrated busy periods good for product exposure',
      '☕ Coffee shop atmosphere - relaxed setting where customers stay and try new beverages'
    ],
    reasoning: 'MODERATE FIT: Central weekend brunch café with decent traffic and coffee shop vibe. Papi Maté offers weekend brunch beverage alternative, though weekend-only limits volume potential.',
    notes: 'Weekend brunch coffee shop near Opéra Garnier'
  }
];

// DU BRETON BACON USE CASE: Premium organic bacon
// Target: Restaurants using bacon, chain opportunities, organic/quality focus
export const duBretonBaconRestaurants = [
  {
    id: 2001,
    name: 'Bioburger Victoire',
    address: '10 Rue de la Victoire, 75009 Paris',
    city: 'Paris',

    // 1. Menu Analysis
    menu_items: ['bio burgers with bacon', 'bacon cheeseburger', 'premium bacon topping', 'organic ingredients', 'seasonal menu'],
    menu_categories: ['organic-burgers', 'premium-fast-casual', 'sustainable-dining'],
    menu_keywords: ['organic burgers', 'bio certified', 'serves bacon', 'premium ingredients', 'seasonal products', 'sustainable'],

    // 2. Network/Chain Information ⭐ CRITICAL
    is_chain: true,
    chain_name: 'Bioburger',
    total_locations: 18,
    other_locations: [
      { name: 'Bioburger Saint-Lazare', city: 'Paris', distance: '1.2km' },
      { name: 'Bioburger Montparnasse', city: 'Paris', distance: '3.5km' },
      { name: 'Bioburger Lyon', city: 'Lyon', distance: '465km' },
      { name: 'Bioburger Bordeaux', city: 'Bordeaux', distance: '580km' }
    ],
    ownership_type: 'corporate',
    parent_company: 'Bioburger France',
    sister_restaurants: [],

    // 3. Traffic/Volume
    estimated_daily_customers: 285,
    peak_hours: ['12:00-14:00', '19:00-21:00'],
    average_wait_time: 15,

    // 4. Region
    proximity_to_distribution: { distance_km: 2, travel_time_minutes: 7, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 12, competitive_intensity: 'high' },
    market_maturity: 'mature',

    // 5. Social Media Following
    instagram_followers: 34500,
    facebook_followers: 48000,
    tiktok_followers: 7200,

    // 6. Customer Status
    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    // 7. Decision Maker Information
    decision_maker: {
      name: 'Pierre Lamotte',
      role: 'Purchasing Director',
      phone: '+33 1 45 26 83 74',
      email: 'p.lamotte@bioburger.fr'
    },

    // 8. Price Sensitivity
    average_menu_price: 16,
    seating_capacity: 48,
    price_sensitivity_score: 'low',

    restaurant_type: 'organic-burger-chain',
    price_range: '€€€',
    google_rating: 4.4,
    review_count: 2341,
    score: 99,
    sales_arguments: [
      '🏆 18-LOCATION ORGANIC BURGER CHAIN - Landing Bioburger means national rollout potential across France (Paris, Lyon, Bordeaux)',
      '✅ 100% ORGANIC POSITIONING - Du Breton\'s organic, GMO-free, animal welfare certifications are EXACTLY what their brand requires',
      '🥓 Bacon featured prominently in menu (bacon cheeseburger, premium toppings) - consistent high-volume usage'
    ],
    reasoning: 'PERFECT MATCH: Organic burger chain where Du Breton\'s certifications directly support core brand promise. 18-location expansion opportunity with strong menu presence for bacon products.',
    notes: 'Organic burger chain with sustainable focus - ideal certification match'
  },

  {
    id: 2002,
    name: 'Dr. Auguste',
    address: '35 Rue Bergère, 75009 Paris',
    city: 'Paris',

    menu_items: ['gourmet bacon burgers', 'signature bacon cheese', 'bacon fries', 'premium toppings', 'craft burgers'],
    menu_categories: ['gourmet-burgers', 'premium-dining', 'craft-burgers'],
    menu_keywords: ['gourmet burgers', 'serves bacon', 'premium quality', 'superior ingredients', 'craft food'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 195,
    peak_hours: ['12:00-14:30', '19:00-22:00'],
    average_wait_time: 20,

    proximity_to_distribution: { distance_km: 2.3, travel_time_minutes: 8, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 14, competitive_intensity: 'high' },
    market_maturity: 'mature',

    instagram_followers: 16800,
    facebook_followers: 8900,
    tiktok_followers: 2400,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Auguste Martin',
      role: 'Owner & Chef',
      phone: '+33 1 48 24 56 78',
      email: 'auguste@drauguste.paris'
    },

    average_menu_price: 19,
    seating_capacity: 42,
    price_sensitivity_score: 'low',

    restaurant_type: 'gourmet-burger',
    price_range: '€€€',
    google_rating: 4.6,
    review_count: 1567,
    score: 94,
    sales_arguments: [
      '🥓 Signature bacon burgers with premium positioning - quality bacon is critical to brand reputation',
      '💰 €19 average menu price - premium pricing supports premium ingredient costs',
      '👨‍🍳 Chef-owner operator - decision maker values ingredient quality and sourcing story'
    ],
    reasoning: 'EXCELLENT MATCH: Gourmet burger restaurant with premium positioning where bacon quality directly impacts signature dishes. Chef-owner values ingredient provenance and certifications.',
    notes: 'Independent gourmet burger spot with premium quality focus'
  },

  {
    id: 2003,
    name: 'Le Butcher de la Madeleine',
    address: 'Proche Opéra/Place de la Madeleine, 75009 Paris',
    city: 'Paris',

    menu_items: ['gourmet halal burgers', 'bacon alternatives', 'certified meats', 'homemade fries', 'premium ingredients'],
    menu_categories: ['halal-burgers', 'gourmet-fast-food', 'certified-meats'],
    menu_keywords: ['halal certified', 'gourmet burgers', 'certified meats', 'homemade', 'quality ingredients'],

    is_chain: true,
    chain_name: 'Le Butcher',
    total_locations: 7,
    other_locations: [
      { name: 'Le Butcher Châtelet', city: 'Paris', distance: '2km' },
      { name: 'Le Butcher République', city: 'Paris', distance: '3km' },
      { name: 'Le Butcher Marseille', city: 'Marseille', distance: '775km' }
    ],
    ownership_type: 'franchise',

    estimated_daily_customers: 240,
    peak_hours: ['12:00-14:00', '19:00-21:30'],
    average_wait_time: 18,

    proximity_to_distribution: { distance_km: 1.8, travel_time_minutes: 6, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 18, competitive_intensity: 'high' },
    market_maturity: 'mature',

    instagram_followers: 22400,
    facebook_followers: 31000,
    tiktok_followers: 4100,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Karim Benali',
      role: 'Franchise Owner',
      phone: '+33 1 42 65 23 89',
      email: 'madeleine@lebutcher.fr'
    },

    average_menu_price: 16,
    seating_capacity: 55,
    price_sensitivity_score: 'medium',

    restaurant_type: 'halal-burger-chain',
    price_range: '€€',
    google_rating: 4.3,
    review_count: 1876,
    score: 88,
    sales_arguments: [
      '🏆 7-location halal burger chain - franchise model enables rapid expansion if successful',
      '✅ Certified meats focus - animal welfare certification aligns with halal certification standards',
      '📍 Prime Opéra/Madeleine location - high tourist and business traffic ensures volume'
    ],
    reasoning: 'STRONG FIT: Halal burger chain where animal welfare certification complements halal standards. 7-location expansion potential with quality-focused positioning.',
    notes: 'Note: Halal certification - confirm Du Breton halal status or target non-pork products'
  },

  {
    id: 2004,
    name: 'BB Blanche',
    address: 'Hôtel particulier, 75009 Paris',
    city: 'Paris',

    menu_items: ['premium brunch with bacon', 'eggs benedict', 'bacon avocado toast', 'gourmet breakfast', 'charcuterie boards'],
    menu_categories: ['premium-brunch', 'hotel-dining', 'luxury-breakfast'],
    menu_keywords: ['premium', 'luxury brunch', 'serves bacon', 'organic focus', 'high-end ingredients'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 165,
    peak_hours: ['11:00-15:00', '18:00-21:00'],
    average_wait_time: 25,

    proximity_to_distribution: { distance_km: 2, travel_time_minutes: 7, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 10, competitive_intensity: 'medium' },
    market_maturity: 'mature',

    instagram_followers: 42000,
    facebook_followers: 15200,
    tiktok_followers: 8900,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Béatrice Blanc',
      role: 'Owner & Creative Director',
      phone: '+33 1 45 26 87 09',
      email: 'contact@bbblanche.paris'
    },

    average_menu_price: 28,
    seating_capacity: 55,
    price_sensitivity_score: 'very low',

    restaurant_type: 'luxury-brunch',
    price_range: '€€€€',
    google_rating: 4.7,
    review_count: 1432,
    score: 96,
    sales_arguments: [
      '💎 LUXURY POSITIONING (€28 avg) - Premium bacon pricing not a barrier, quality story adds menu value',
      '✅ Organic health-conscious focus - Du Breton\'s certifications align perfectly with brand ethos',
      '🥓 Bacon in signature dishes (eggs benedict, avocado toast) - quality directly impacts customer experience'
    ],
    reasoning: 'PERFECT MATCH: Luxury brunch venue where ingredient provenance and certifications are paramount. Premium positioning eliminates price sensitivity. Bacon quality is signature dish differentiator.',
    notes: 'Ultra-premium brunch destination in private mansion setting'
  },

  {
    id: 2005,
    name: 'Coffee Faubourg',
    address: '67 Rue du Faubourg Montmartre, 75009 Paris',
    city: 'Paris',

    menu_items: ['world brunch', 'bacon eggs', 'premium breakfast', 'international cuisine', 'gourmet coffee'],
    menu_categories: ['premium-brunch', 'world-cuisine', 'gourmet-cafe'],
    menu_keywords: ['exceptional cuisine', 'premium brunch', 'serves bacon', 'world flavors', 'gourmet', 'note 9.5/10'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 180,
    peak_hours: ['10:00-14:00', '18:00-21:00'],
    average_wait_time: 22,

    proximity_to_distribution: { distance_km: 2.6, travel_time_minutes: 9, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 15, competitive_intensity: 'high' },
    market_maturity: 'mature',

    instagram_followers: 18900,
    facebook_followers: 12400,
    tiktok_followers: 3700,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'François Dubois',
      role: 'Owner & Executive Chef',
      phone: '+33 1 48 78 65 43',
      email: 'chef@coffeefaubourg.fr'
    },

    average_menu_price: 24,
    seating_capacity: 50,
    price_sensitivity_score: 'low',

    restaurant_type: 'gourmet-brunch',
    price_range: '€€€',
    google_rating: 4.8,
    review_count: 934,
    score: 95,
    sales_arguments: [
      '⭐ 9.5/10 RATING - Exceptional cuisine quality means ingredient excellence is core to brand',
      '🥓 Premium world brunch with bacon - international chef values ingredient sourcing stories',
      '💰 €24 average - premium pricing supports artisanal bacon investment'
    ],
    reasoning: 'EXCELLENT MATCH: Gourmet brunch spot with exceptional quality ratings where bacon provenance and certifications enhance premium positioning. Chef-driven menu values ingredient stories.',
    notes: 'Highly-rated gourmet brunch with world cuisine influences'
  },

  {
    id: 2006,
    name: 'Pépé Ronchon',
    address: '9e arrondissement (quartier central), 75009 Paris',
    city: 'Paris',

    menu_items: ['italian brunch', 'pancetta dishes', 'creative pasta', 'gourmet breakfast', 'italian charcuterie'],
    menu_categories: ['italian-brunch', 'gourmet-italian', 'creative-cuisine'],
    menu_keywords: ['italian brunch', 'creative', 'gourmet', 'high-end', 'pancetta', 'charcuterie'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 145,
    peak_hours: ['11:00-15:00'],
    average_wait_time: 28,

    proximity_to_distribution: { distance_km: 2.4, travel_time_minutes: 8, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 11, competitive_intensity: 'medium' },
    market_maturity: 'growing',

    instagram_followers: 13600,
    facebook_followers: 6800,
    tiktok_followers: 2100,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Giuseppe Ronchi',
      role: 'Owner & Chef',
      phone: '+33 9 87 34 56 21',
      email: 'giuseppe@peperonchon.fr'
    },

    average_menu_price: 29,
    seating_capacity: 38,
    price_sensitivity_score: 'very low',

    restaurant_type: 'italian-gourmet',
    price_range: '€€€€',
    google_rating: 4.6,
    review_count: 678,
    score: 91,
    sales_arguments: [
      '🇮🇹 Italian gourmet brunch (€29) - high-end positioning supports premium bacon/pancetta',
      '👨‍🍳 Creative chef-driven menu - values unique ingredient stories and certifications',
      '🥓 Italian charcuterie focus - Du Breton can position as "French pancetta" alternative'
    ],
    reasoning: 'STRONG MATCH: High-end Italian brunch where bacon/pancetta quality matters. Creative chef values ingredient sourcing. Premium €29 price point eliminates cost concerns.',
    notes: 'Creative Italian gourmet brunch - premium price point'
  },

  {
    id: 2007,
    name: 'Frenchie Pigalle',
    address: 'Pigalle, 75009 Paris',
    city: 'Paris',

    menu_items: ['continental brunch', 'bacon eggs', 'charcuterie selection', 'french breakfast', 'premium pastries'],
    menu_categories: ['hotel-restaurant', 'continental-brunch', 'fine-dining'],
    menu_keywords: ['premium hotel', 'continental brunch', 'serves bacon', 'fine dining', 'upscale'],

    is_chain: true,
    chain_name: 'Frenchie Restaurants',
    total_locations: 4,
    other_locations: [
      { name: 'Frenchie Restaurant', city: 'Paris 2nd', distance: '2.5km' },
      { name: 'Frenchie Wine Bar', city: 'Paris 2nd', distance: '2.5km' },
      { name: 'Frenchie To Go', city: 'Paris 2nd', distance: '2.5km' }
    ],
    ownership_type: 'corporate',
    parent_company: 'Frenchie Group',

    estimated_daily_customers: 120,
    peak_hours: ['08:00-11:00', '12:00-14:00'],
    average_wait_time: 20,

    proximity_to_distribution: { distance_km: 2.1, travel_time_minutes: 7, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 9, competitive_intensity: 'medium' },
    market_maturity: 'mature',

    instagram_followers: 52000,
    facebook_followers: 28000,
    tiktok_followers: 9100,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Gregory Marchand',
      role: 'Executive Chef & Owner',
      phone: '+33 1 40 28 45 67',
      email: 'gregory@frenchiegroup.com'
    },

    average_menu_price: 32,
    seating_capacity: 45,
    price_sensitivity_score: 'very low',

    restaurant_type: 'hotel-fine-dining',
    price_range: '€€€€',
    google_rating: 4.7,
    review_count: 1234,
    score: 97,
    sales_arguments: [
      '🏆 FRENCHIE GROUP - 4-location restaurant group with acclaimed reputation, rollout potential',
      '⭐ Fine dining pedigree - ingredient provenance is paramount, certifications add menu storytelling',
      '💎 €32 avg hotel brunch - ultra-premium pricing means bacon quality over cost'
    ],
    reasoning: 'PERFECT MATCH: Acclaimed restaurant group where ingredient sourcing and certifications are core to brand. Hotel setting and fine dining reputation demand premium quality. Multi-location expansion opportunity.',
    notes: 'Prestigious Frenchie restaurant group - hotel fine dining'
  },

  {
    id: 2008,
    name: 'PACKIAMS',
    address: '72 Bd de Strasbourg (limite 9e/10e), 75009 Paris',
    city: 'Paris',

    menu_items: ['burgers', 'bacon cheeseburger', 'fries', 'cheesecake', 'american-style food'],
    menu_categories: ['burger-restaurant', 'american-diner', 'casual-dining'],
    menu_keywords: ['delicious burgers', 'serves bacon', 'fries', 'american food', '9.3/10 rating'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 210,
    peak_hours: ['12:00-14:00', '19:00-22:00'],
    average_wait_time: 17,

    proximity_to_distribution: { distance_km: 3.2, travel_time_minutes: 11, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 16, competitive_intensity: 'high' },
    market_maturity: 'mature',

    instagram_followers: 11200,
    facebook_followers: 7600,
    tiktok_followers: 1800,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Sami Packiam',
      role: 'Owner',
      phone: '+33 9 67 89 45 23',
      email: 'contact@packiams.fr'
    },

    average_menu_price: 14,
    seating_capacity: 42,
    price_sensitivity_score: 'medium',

    restaurant_type: 'burger-diner',
    price_range: '€€',
    google_rating: 4.6,
    review_count: 876,
    score: 86,
    sales_arguments: [
      '⭐ 9.3/10 rating - quality burgers where bacon quality directly impacts reputation',
      '🥓 Bacon cheeseburger on menu - consistent usage for core menu items',
      '📍 Bd de Strasbourg location - high foot traffic boundary 9th/10th arrondissement'
    ],
    reasoning: 'SOLID FIT: Highly-rated independent burger spot where bacon quality matters. Good volume and burger-focused menu ensure consistent usage, though mid-range pricing may limit margin flexibility.',
    notes: 'Popular burger joint with strong ratings on Bd de Strasbourg'
  },

  {
    id: 2009,
    name: 'Milo',
    address: '75009 Paris (Grands Boulevards area)',
    city: 'Paris',

    menu_items: ['tender burgers', 'bacon toppings', 'gourmet fries', 'craft burgers'],
    menu_categories: ['burger-restaurant', 'rock-bar', 'casual-dining'],
    menu_keywords: ['tender burgers', 'perfect cooking', 'serves bacon', 'rock atmosphere', 'craft burgers'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 175,
    peak_hours: ['12:00-14:00', '19:00-21:30'],
    average_wait_time: 16,

    proximity_to_distribution: { distance_km: 2.5, travel_time_minutes: 8, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 17, competitive_intensity: 'high' },
    market_maturity: 'mature',

    instagram_followers: 8900,
    facebook_followers: 4200,
    tiktok_followers: 1100,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Milo Rodriguez',
      role: 'Owner',
      phone: '+33 9 54 32 78 90',
      email: 'milo@miloburger.paris'
    },

    average_menu_price: 15,
    seating_capacity: 38,
    price_sensitivity_score: 'medium',

    restaurant_type: 'rock-burger-bar',
    price_range: '€€',
    google_rating: 4.4,
    review_count: 654,
    score: 83,
    sales_arguments: [
      '🍔 "Perfect cooking" reputation - quality-focused burger spot where ingredients matter',
      '🥓 Bacon toppings available - regular menu presence ensures consistent volume',
      '🎸 Rock atmosphere near Grands Boulevards - unique vibe attracts loyal customer base'
    ],
    reasoning: 'DECENT FIT: Quality-focused burger bar where cooking perfection extends to ingredient sourcing. Mid-range positioning may limit premium bacon pricing, but craft burger focus values quality.',
    notes: 'Rock-themed burger bar known for perfect burger cooking'
  },

  {
    id: 2010,
    name: 'District 9',
    address: '9e arrondissement (boui-boui central), 75009 Paris',
    city: 'Paris',

    menu_items: ['banh mi sandwiches', 'vietnamese specialties', 'fresh ingredients', 'asian fusion'],
    menu_categories: ['vietnamese-sandwich', 'asian-fusion', 'fast-casual'],
    menu_keywords: ['banh mi', 'fresh', 'authentic', 'quality ingredients', 'vietnamese', 'affordable premium'],

    is_chain: false,
    chain_name: null,
    total_locations: 1,
    other_locations: [],
    ownership_type: 'independent',

    estimated_daily_customers: 225,
    peak_hours: ['12:00-14:00', '18:00-20:00'],
    average_wait_time: 12,

    proximity_to_distribution: { distance_km: 2.3, travel_time_minutes: 8, distributor_name: 'Paris Central' },
    competitor_density: { radius_km: 2, similar_restaurants_count: 13, competitive_intensity: 'medium' },
    market_maturity: 'growing',

    instagram_followers: 14700,
    facebook_followers: 9800,
    tiktok_followers: 4300,

    current_products: [],
    relationship_stage: 'lead',
    last_contact_date: null,

    decision_maker: {
      name: 'Linh Nguyen',
      role: 'Owner',
      phone: '+33 9 81 56 78 90',
      email: 'linh@district9paris.fr'
    },

    average_menu_price: 11,
    seating_capacity: 28,
    price_sensitivity_score: 'medium',

    restaurant_type: 'vietnamese-fusion',
    price_range: '€',
    google_rating: 4.5,
    review_count: 743,
    score: 79,
    sales_arguments: [
      '🥖 Authentic banh mi with quality focus - attentive to ingredient sourcing',
      '🔥 High volume (225 customers/day) - fast-casual format ensures consistent usage',
      '🌟 "Affordable premium" positioning - values quality ingredients within budget constraints'
    ],
    reasoning: 'MODERATE FIT: High-volume Vietnamese sandwich shop with ingredient quality focus. Lower price point (€11 avg) may challenge premium bacon pricing, but volume and quality attention offer opportunity.',
    notes: 'Note: Banh mi typically uses pork - confirm if Du Breton pork products fit menu'
  }
];

// Helper function to get mock data by product type
export const getMockDataForProduct = (productName) => {
  const lowerName = productName.toLowerCase();

  if (lowerName.includes('papi') || lowerName.includes('maté') || lowerName.includes('mate')) {
    return papiMateRestaurants;
  }

  if (lowerName.includes('bacon') || lowerName.includes('breton')) {
    return duBretonBaconRestaurants;
  }

  // Default: return Papi Maté data
  return papiMateRestaurants;
};
