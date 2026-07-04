export interface Region {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Resort {
  id: string;
  region_id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  location: string | null;
  price_range: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Lodging {
  id: string;
  resort_id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  price_per_night: number | null;
  capacity: number | null;
  amenities: string[] | null;
  is_active: boolean;
  created_at: string;
}

export interface Pass {
  id: string;
  resort_id: string;
  name: string;
  description: string | null;
  price: number;
  duration_days: number | null;
  is_active: boolean;
  created_at: string;
}

export interface Inquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  interested_resort_id: string | null;
  message: string | null;
  status: 'pending' | 'contacted' | 'resolved';
  created_at: string;
}

export interface ActionResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface LandingPageData {
  regions: Region[];
  resorts: Resort[];
  lodgings: Lodging[];
  passes: Pass[];
}