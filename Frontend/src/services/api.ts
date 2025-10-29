/**
 * API Service for connecting to the Flask Backend
 * Handles all HTTP requests to the yield prediction API
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export interface YieldPrediction {
  district: string;
  state: string;
  year: number;
  predictedYield: number;
  coordinates: [number, number];
  xaiFeatures: XAIFeature[];
}

export interface XAIFeature {
  name: string;
  shapValue: number;
  description: string;
}

export interface ShapExplanation {
  district: string;
  state: string;
  year: number;
  features: XAIFeature[];
}

/**
 * Get yield predictions with optional filters
 */
export const getYieldPredictions = async (
  states?: string[],
  districts?: string[],
  year?: number
): Promise<YieldPrediction[]> => {
  const params = new URLSearchParams();
  if (states && states.length > 0) params.append('state', states.join(','));
  if (districts && districts.length > 0) params.append('district', districts.join(','));
  if (year) params.append('year', year.toString());
  
  const url = `${API_BASE_URL}/api/predict${params.toString() ? `?${params.toString()}` : ''}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching yield predictions:', error);
    throw error;
  }
};

/**
 * Get SHAP explanations for a specific district
 */
export const getShapExplanations = async (
  district: string,
  state: string,
  year?: number
): Promise<ShapExplanation> => {
  const params = new URLSearchParams();
  params.append('district', district);
  params.append('state', state);
  if (year) params.append('year', year.toString());
  
  const url = `${API_BASE_URL}/api/shap?${params.toString()}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching SHAP explanations:', error);
    throw error;
  }
};

/**
 * Get list of all available districts by state
 */
export const getDistricts = async (): Promise<Record<string, string[]>> => {
  const url = `${API_BASE_URL}/api/districts`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching districts:', error);
    throw error;
  }
};

/**
 * Get list of available years
 */
export const getYears = async (): Promise<number[]> => {
  const url = `${API_BASE_URL}/api/years`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching years:', error);
    throw error;
  }
};

/**
 * Get dataset statistics
 */
export const getStats = async (): Promise<{
  totalRecords: number;
  districts: number;
  states: number;
  years: { min: number; max: number; count: number };
  averageYield: number;
  yieldRange: { min: number; max: number };
}> => {
  const url = `${API_BASE_URL}/api/stats`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching stats:', error);
    throw error;
  }
};

/**
 * Check if backend is available
 */
export const checkBackendHealth = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/`);
    return response.ok;
  } catch {
    return false;
  }
};

/**
 * Get historical yield data for a district across all years
 */
export interface HistoricalDataResponse {
  district: string;
  state: string;
  years: { year: number; yield: number }[];
}

export const getHistoricalData = async (
  district: string,
  state: string
): Promise<HistoricalDataResponse> => {
  const params = new URLSearchParams();
  params.append('district', district);
  params.append('state', state);
  
  const url = `${API_BASE_URL}/api/historical?${params.toString()}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching historical data:', error);
    throw error;
  }
};

