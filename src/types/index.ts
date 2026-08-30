export interface User {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

export interface Destination {
  id: string;
  name: string;
  slug: string;
  country: string;
  description: string;
  longDesc?: string | null;
  image: string;
  gallery?: string | null;
  price: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  latitude?: number | null;
  longitude?: number | null;
  categoryId?: string | null;
  category?: Category | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string | null;
  description?: string | null;
}

export interface Booking {
  id: string;
  userId: string;
  destId: string;
  startDate: Date;
  endDate: Date;
  travelers: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  paymentId?: string | null;
  destination?: Destination;
  createdAt: Date;
}

export interface Review {
  id: string;
  userId: string;
  destId: string;
  rating: number;
  comment: string;
  user?: User;
  createdAt: Date;
}

export interface CartItem {
  id: string;
  userId: string;
  destId: string;
  quantity: number;
  destination?: Destination;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface SearchFilters {
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  country?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
