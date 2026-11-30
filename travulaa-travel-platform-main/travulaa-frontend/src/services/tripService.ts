/**
 * Trip Service
 * All trip-related API calls
 */
import { api } from './api';
import { ApiResponse, Trip, TripType } from '../types/trip.types';

const TRIPS_ENDPOINT = '/trips';

/**
 * Trip Service
 */
export const tripService = {
  /**
   * Get all active trips
   */
  getAllTrips: async (): Promise<Trip[]> => {
    const response = await api.get<ApiResponse<Trip[]>>(TRIPS_ENDPOINT);
    return response.data.data;
  },

  /**
   * Get trip by ID
   */
  getTripById: async (id: number): Promise<Trip> => {
    const response = await api.get<ApiResponse<Trip>>(`${TRIPS_ENDPOINT}/${id}`);
    return response.data.data;
  },

  /**
   * Get trip by slug
   */
  getTripBySlug: async (slug: string): Promise<Trip> => {
    const response = await api.get<ApiResponse<Trip>>(`${TRIPS_ENDPOINT}/slug/${slug}`);
    return response.data.data;
  },

  /**
   * Get featured trips
   */
  getFeaturedTrips: async (): Promise<Trip[]> => {
    const response = await api.get<ApiResponse<Trip[]>>(`${TRIPS_ENDPOINT}/featured`);
    return response.data.data;
  },

  /**
   * Search trips by keyword
   */
  searchTrips: async (keyword?: string): Promise<Trip[]> => {
    const params = keyword ? { keyword } : {};
    const response = await api.get<ApiResponse<Trip[]>>(`${TRIPS_ENDPOINT}/search`, { params });
    return response.data.data;
  },

  /**
   * Filter trips by type
   */
  getTripsByType: async (type: TripType): Promise<Trip[]> => {
    const response = await api.get<ApiResponse<Trip[]>>(`${TRIPS_ENDPOINT}/filter/type`, {
      params: { type },
    });
    return response.data.data;
  },

  /**
   * Filter trips by category
   */
  getTripsByCategory: async (categoryId: number): Promise<Trip[]> => {
    const response = await api.get<ApiResponse<Trip[]>>(
      `${TRIPS_ENDPOINT}/filter/category/${categoryId}`
    );
    return response.data.data;
  },

  /**
   * Filter trips by price range
   */
  getTripsByPriceRange: async (minPrice: number, maxPrice: number): Promise<Trip[]> => {
    const response = await api.get<ApiResponse<Trip[]>>(`${TRIPS_ENDPOINT}/filter/price`, {
      params: { minPrice, maxPrice },
    });
    return response.data.data;
  },
};

export default tripService;

