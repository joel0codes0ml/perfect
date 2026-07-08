export interface Service {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  benefits: string[];
  imageUrl?: string;
  iconName: string;
  priceEstimate?: string;
  category: 'residential' | 'commercial' | 'specialized';
}

export interface Review {
  id: string;
  name: string;
  comment: string;
  rating: number;
  date: string;
  initials: string;
  initialColor: string;
}

export interface Feature {
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'all' | 'sofa' | 'carpet' | 'upholstery' | 'office' | 'residential';
  isBeforeAfter?: boolean;
  beforeImageUrl?: string;
  afterImageUrl?: string;
}

export interface Booking {
  id: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  serviceNeeded: string;
  location: string;
  preferredDate: string;
  message: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}
