// Colors - Agricultural Business Palette
export const COLORS = {
  // Primary colors - Agricultural Green
  primary: '#22C55E',
  primaryLight: '#4ADE80',
  primaryDark: '#16A34A',
  primarySoft: '#F0FDF4',
  
  // Secondary colors - Earth Brown
  secondary: '#92400E',
  secondaryLight: '#A16207',
  secondaryDark: '#78350F',
  secondarySoft: '#FEF3E2',
  
  // Accent colors - Sky Blue for services
  accent: '#0EA5E9',
  accentLight: '#38BDF8',
  accentDark: '#0284C7',
  accentSoft: '#F0F9FF',
  
  // Tertiary colors - Deep Purple
  tertiary: '#8B5CF6',
  tertiaryLight: '#A78BFA',
  tertiaryDark: '#7C3AED',
  tertiarySoft: '#F5F3FF',
  
  // Neutral colors - Modern grays
  white: '#FFFFFF',
  black: '#0F172A',
  gray: {
    25: '#FCFCFD',
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },
  
  // Status colors - Modern variants
  success: '#10B981',
  successLight: '#34D399',
  successSoft: '#ECFDF5',
  
  error: '#EF4444',
  errorLight: '#F87171',
  errorSoft: '#FEF2F2',
  
  warning: '#F59E0B',
  warningLight: '#FBBF24',
  warningSoft: '#FFFBEB',
  
  info: '#3B82F6',
  infoLight: '#60A5FA',
  infoSoft: '#EFF6FF',
  
  // Background colors - Clean and modern
  background: '#FFFFFF',
  backgroundSecondary: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceSecondary: '#F1F5F9',
  card: '#FFFFFF',
  
  // Text colors - Better contrast
  text: {
    primary: '#0F172A',
    secondary: '#475569',
    tertiary: '#64748B',
    disabled: '#94A3B8',
    hint: '#CBD5E1',
    inverse: '#FFFFFF',
  },
  
  // Border colors
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  divider: '#CBD5E1',
  
  // Shadow colors
  shadow: 'rgba(15, 23, 42, 0.1)',
  shadowLight: 'rgba(15, 23, 42, 0.05)',
  shadowMedium: 'rgba(15, 23, 42, 0.15)',
  shadowDark: 'rgba(15, 23, 42, 0.25)',
  
  // Overlay colors
  overlay: 'rgba(15, 23, 42, 0.6)',
  overlayLight: 'rgba(15, 23, 42, 0.4)',
  overlayDark: 'rgba(15, 23, 42, 0.8)',
  
  // Rating colors
  rating: '#FBBF24',
  ratingStar: '#F59E0B',
  
  // Delivery status colors
  preparing: '#F59E0B',
  onTheWay: '#3B82F6',
  delivered: '#10B981',
  cancelled: '#EF4444',
  
  // Gradient colors
  gradient: {
    primary: ['#FF6B4A', '#E54A2E'],
    secondary: ['#22C55E', '#16A34A'],
    accent: ['#FBBF24', '#F59E0B'],
    warm: ['#FF6B4A', '#FBBF24'],
    cool: ['#3B82F6', '#8B5CF6'],
    fresh: ['#22C55E', '#10B981'],
  },
  
  // Agricultural product category colors
  categories: {
    seeds: '#22C55E',
    fertilizers: '#92400E',
    pesticides: '#EF4444',
    equipment: '#64748B',
    services: '#0EA5E9',
    diagnostics: '#8B5CF6',
    fieldVisit: '#F59E0B',
    consultation: '#10B981',
  },
};

// Typography
export const FONTS = {
  // Font families
  regular: 'System',
  medium: 'System',
  bold: 'System',
  light: 'System',
  
  // Urdu/Arabic font families (using system fonts for now)
  urdu: {
    regular: 'System', // Will use system Arabic/Urdu fonts
    medium: 'System',
    bold: 'System',
    light: 'System',
  },
  
  // Font sizes
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  
  // Urdu font sizes (slightly larger for better readability)
  urduSizes: {
    xs: 14,
    sm: 16,
    base: 18,
    lg: 20,
    xl: 22,
    '2xl': 26,
    '3xl': 32,
    '4xl': 38,
    '5xl': 50,
  },
  
  // Line heights
  lineHeights: {
    xs: 16,
    sm: 20,
    base: 24,
    lg: 28,
    xl: 32,
    '2xl': 36,
    '3xl': 40,
    '4xl': 44,
    '5xl': 56,
  },
  
  // Urdu line heights (more spacious for better readability)
  urduLineHeights: {
    xs: 20,
    sm: 24,
    base: 28,
    lg: 32,
    xl: 36,
    '2xl': 40,
    '3xl': 44,
    '4xl': 48,
    '5xl': 60,
  },
};

// Spacing - Modern scale
export const SPACING = {
  px: 1,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  3.5: 14,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  11: 44,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  28: 112,
  32: 128,
  36: 144,
  40: 160,
  44: 176,
  48: 192,
  52: 208,
  56: 224,
  60: 240,
  64: 256,
  72: 288,
  80: 320,
  96: 384,
  
  // Semantic spacing
  xs: 4,
  sm: 8,
  base: 16,
  md: 20,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
  '4xl': 80,
  '5xl': 96,
};

// Border radius - Modern rounded corners
export const RADIUS = {
  none: 0,
  xs: 2,
  sm: 4,
  base: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  '4xl': 32,
  full: 9999,
  
  // Component specific
  button: 8,
  card: 12,
  input: 8,
  modal: 16,
  avatar: 9999,
  badge: 6,
  chip: 20,
};

// Shadows - Modern soft shadows
export const SHADOWS = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  xs: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 2,
  },
  base: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 4,
  },
  md: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
  lg: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 15,
    elevation: 8,
  },
  xl: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 1,
    shadowRadius: 25,
    elevation: 12,
  },
  card: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  button: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 4,
  },
  modal: {
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 16,
  },
};

// Layout
export const LAYOUT = {
  screen: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.base,
  },
  header: {
    height: 60,
  },
  tabBar: {
    height: 60,
  },
  card: {
    padding: SPACING.base,
    borderRadius: RADIUS.lg,
  },
  button: {
    height: 48,
    borderRadius: RADIUS.base,
  },
  input: {
    height: 48,
    borderRadius: RADIUS.base,
    paddingHorizontal: SPACING.base,
  },
};

// Animation
export const ANIMATION = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

// Screen dimensions (will be set dynamically)
export const SCREEN = {
  width: 375, // Default, will be updated
  height: 667, // Default, will be updated
};

// API endpoints
export const API_ENDPOINTS = {
  BASE_URL: 'https://api.sadiqagricomplex.com/v1',
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    FORGOT_PASSWORD: '/auth/forgot-password',
    REFRESH_TOKEN: '/auth/refresh-token',
  },
  PRODUCTS: {
    GET_ALL: '/products',
    GET_BY_ID: '/products/:id',
    GET_BY_CATEGORY: '/products/category/:category',
    SEARCH: '/products/search',
    GET_CATEGORIES: '/products/categories',
  },
  SERVICES: {
    FIELD_VISITS: '/services/field-visits',
    DIAGNOSTICS: '/services/diagnostics',
    CONSULTATION: '/services/consultation',
    SCHEDULE_VISIT: '/services/schedule-visit',
  },
  ORDERS: {
    CREATE: '/orders',
    GET_ALL: '/orders',
    GET_BY_ID: '/orders/:id',
    UPDATE_STATUS: '/orders/:id/status',
    TRACK: '/orders/:id/track',
  },
  DIAGNOSTICS: {
    UPLOAD_IMAGE: '/diagnostics/upload',
    GET_DIAGNOSIS: '/diagnostics/:id',
    GET_HISTORY: '/diagnostics/history',
    PEST_IDENTIFICATION: '/diagnostics/pest-identification',
    DISEASE_DETECTION: '/diagnostics/disease-detection',
    SOIL_ANALYSIS: '/diagnostics/soil-analysis',
  },
  USER: {
    GET_PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
    GET_FARMS: '/user/farms',
    ADD_FARM: '/user/farms',
    UPDATE_FARM: '/user/farms/:id',
    DELETE_FARM: '/user/farms/:id',
    GET_FAVORITES: '/user/favorites',
    ADD_FAVORITE: '/user/favorites',
    REMOVE_FAVORITE: '/user/favorites/:id',
  },
};

// Storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: '@auth_token',
  REFRESH_TOKEN: '@refresh_token',
  USER_DATA: '@user_data',
  CART_ITEMS: '@cart_items',
  FARMS: '@farms',
  FAVORITES: '@favorites',
  SEARCH_HISTORY: '@search_history',
  APP_SETTINGS: '@app_settings',
  FIELD_VISITS: '@field_visits',
  DIAGNOSTICS_HISTORY: '@diagnostics_history',
};