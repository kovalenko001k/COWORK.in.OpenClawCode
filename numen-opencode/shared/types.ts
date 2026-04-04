/**
 * Shared TypeScript types for NUMEN OpenCode
 */

// ============================================
// User & Authentication Types
// ============================================

export interface User {
  id: string
  email: string
  name: string
  birthDate: string
  birthTime: string
  birthCity: string
  language: string
  subscriptionPlan: 'free' | 'premium' | 'vip'
  createdAt: string
}

export interface OnboardingData {
  name: string
  birthDate: string // DD.MM.YYYY
  birthTime: string // HH:MM
  birthCity: string
  goal: 'self-knowledge' | 'love' | 'career'
  language: string
}

// ============================================
// Astrology Types
// ============================================

export interface PlanetPosition {
  name: string
  sign: string
  degree: number
  house: number
  retrograde: boolean
}

export interface House {
  number: number
  sign: string
  degree: number
}

export interface Aspect {
  planet1: string
  planet2: string
  type: 'conjunction' | 'opposition' | 'trine' | 'square' | 'sextile'
  degree: number
  orb: number
}

export interface NatalChart {
  userId: string
  birthDate: string
  birthTime: string
  birthCity: string
  coordinates: {
    lat: number
    lon: number
  }
  planets: PlanetPosition[]
  houses: House[]
  aspects: Aspect[]
  sunSign: string
  moonSign: string
  ascendant: string
}

export interface Transit {
  planet: string
  sign: string
  degree: number
  aspectTo: string
  type: string
}

// ============================================
// Numerology Types
// ============================================

export interface PythagoreanSquare {
  character: Record<string, number> // 1-9
  energies: Record<string, string>
  description: string
}

export interface DestinyMatrix {
  arcana: Array<{
    position: string
    arcana: string
    meaning: string
  }>
  energies: Record<string, number>
  description: string
}

export interface NumerologyData {
  birthDate: string
  lifePathNumber: number
  destinyNumber: number
  soulNumber: number
  personalityNumber: number
  pythagoreanSquare: PythagoreanSquare
  destinyMatrix: DestinyMatrix
}

// ============================================
// Tarot Types
// ============================================

export interface TarotCard {
  id: number
  name: string
  nameUk: string
  nameRu: string
  nameEn: string
  arcana: 'Major' | 'Minor'
  number?: number
  suit?: 'Wands' | 'Cups' | 'Swords' | 'Pentacles'
  meaningUpright: string
  meaningReversed: string
  archetype: string
  imageUrl?: string
}

export interface TarotDraw {
  position: string
  card: TarotCard
  reversed: boolean
}

export type SpreadType = 'single' | 'three-card' | 'celtic-cross'

export interface TarotReading {
  spreadType: SpreadType
  cards: TarotDraw[]
  question?: string
  interpretation?: string
  createdAt: string
}

// ============================================
// AI Chat Types
// ============================================

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp?: string
}

export interface ChatRequest {
  message: string
  userId: string
  conversationHistory: ChatMessage[]
  natalData?: Partial<NatalChart>
  numerologyData?: Partial<NumerologyData>
}

export interface ChatResponse {
  message: string
  role: 'assistant'
  contextUsed?: {
    hasNatalData: boolean
    hasNumerologyData: boolean
    historyLength: number
  }
}

// ============================================
// Subscription Types
// ============================================

export interface SubscriptionPlan {
  id: string
  name: string
  price: number
  currency: string
  period: 'monthly' | 'yearly'
  features: string[]
}

export interface UserSubscription {
  plan: SubscriptionPlan
  status: 'active' | 'cancelled' | 'expired'
  expiresAt: string
  autoRenew: boolean
}

// ============================================
// Language Types
// ============================================

export type LanguageCode =
  | 'uk'
  | 'ru'
  | 'en'
  | 'pl'
  | 'de'
  | 'es'
  | 'fr'
  | 'pt'
  | 'tr'
  | 'ar'
  | 'zh'
  | 'ja'
  | 'ko'

export interface Language {
  code: LanguageCode
  name: string
  nativeName: string
  flag?: string
}

export const LANGUAGES: Language[] = [
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', flag: '🇺🇦' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
]

// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
  }
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}
