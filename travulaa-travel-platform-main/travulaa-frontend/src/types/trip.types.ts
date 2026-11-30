/**
 * Type Definitions for Trip-related entities
 * Matches backend DTOs
 */

export interface Category {
  categoryId: number;
  name: string;
  slug: string;
  description?: string;
  iconUrl?: string;
}

export interface Destination {
  destinationId: number;
  name: string;
  slug: string;
  description?: string;
  state: string;
  country: string;
  imageUrl?: string;
  thumbnailUrl?: string;
  isPopular: boolean;
}

export enum TripType {
  ONE_DAY = 'ONE_DAY',
  WEEKEND = 'WEEKEND',
  CUSTOM = 'CUSTOM',
  CORPORATE = 'CORPORATE',
}

export enum DifficultyLevel {
  EASY = 'EASY',
  MODERATE = 'MODERATE',
  DIFFICULT = 'DIFFICULT',
}

export interface Trip {
  tripId: number;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  tripType: TripType;
  durationDays: number;
  durationNights: number;
  pricePerPerson: number;
  featuredImageUrl?: string;
  videoUrl?: string;
  maxCapacity: number;
  minCapacity: number;
  difficultyLevel: DifficultyLevel;
  isActive: boolean;
  isFeatured: boolean;
  category: Category;
  destinations: Destination[];
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  status: 'success' | 'error';
  message: string;
  data: T;
  timestamp: string;
}

export interface TripFilters {
  keyword?: string;
  tripType?: TripType;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  difficultyLevel?: DifficultyLevel;
}

