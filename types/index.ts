export type PhotographyCategory = 
  | 'wedding'
  | 'pre-wedding'
  | 'portrait'
  | 'fashion'
  | 'event'
  | 'commercial';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PhotographyCategory;
  categoryLabel: string;
  imageUrl: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape' | 'wide';
  location?: string;
  year?: string;
  client?: string;
  description?: string;
  tags?: string[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: PhotographyCategory;
  tagline: string;
  description: string;
  deliverables: string[];
  imageUrl: string;
  heroImage: string;
  /** CSS object-position for the hero crop (defaults to centered near the top) */
  heroPosition?: string;
  startingPrice: string;
  features: string[];
}

export interface PackageTier {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  price: string;
  originalPrice?: string;
  duration: string;
  photographers: string;
  editedPhotos: string;
  turnaroundTime: string;
  includes: string[];
  isPopular?: boolean;
  idealFor: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  roleOrEvent: string;
  date: string;
  rating: number;
  quote: string;
  avatarUrl: string;
  weddingLocation?: string;
  photoUrl?: string;
}

export interface WeddingStory {
  id: string;
  slug: string;
  couple: string;
  title: string;
  date: string;
  location: string;
  coverImage: string;
  gallery: string[];
  synopsis: string;
  ceremonyDetails: string;
  quote: string;
  vibe: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  imageUrl: string;
  specialty: string[];
  favoriteGear: string;
  instagram?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  readTime: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  coverImage: string;
  tags: string[];
}

export interface BookingFormData {
  fullName: string;
  email: string;
  whatsappNumber: string;
  category: PhotographyCategory | '';
  eventDate: string;
  eventLocation: string;
  packageSelection: string;
  additionalRequirements: string;
  estimatedGuests?: string;
  budgetRange?: string;
}
