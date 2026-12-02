import {
  Camera,
  Heart,
  MapPin,
  Package,
  Shirt,
  Sparkles,
  User,
  type LucideIcon,
} from 'lucide-react';
import { STUDIO_INFO, type EventGroup } from '@/data/studioData';

export interface GroupConfig {
  id: EventGroup;
  title: string;
  shortTitle: string;
  blurb: string;
  cover: string;
  coverPos: string;
}

export const GROUPS: GroupConfig[] = [
  {
    id: 'weddings',
    title: 'Weddings',
    shortTitle: 'Weddings',
    blurb: 'Every part of your big day, from the engagement to the reception — candid moments, rituals and portraits.',
    cover: '/images/categories/kongu-wedding.jpg',
    coverPos: 'center top',
  },
  {
    id: 'ceremonies',
    title: 'Ceremonies & Functions',
    shortTitle: 'Ceremonies',
    blurb: 'Haldi, mehndi, sangeet, seemantham, housewarming and festivals — traditional functions covered with care.',
    cover: '/images/haldi-ceremony.png',
    coverPos: 'center 18%',
  },
  {
    id: 'family',
    title: 'Family & Kids',
    shortTitle: 'Family & Kids',
    blurb: 'Maternity, newborn, birthdays and anniversaries — gentle, relaxed shoots for the whole family.',
    cover: '/images/categories/newborn-photography.png',
    coverPos: '48% top',
  },
  {
    id: 'portraits',
    title: 'Portraits & Business',
    shortTitle: 'Portraits & Brand',
    blurb: 'Fashion shoots, traditional portraits and corporate events — in our studio or on location.',
    cover: '/images/categories/traditional-portrait.png',
    coverPos: 'center top',
  },
];

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  wedding: Heart,
  'pre-wedding': MapPin,
  portrait: User,
  fashion: Shirt,
  event: Sparkles,
  commercial: Package,
};

export const HERO_PHOTOS = [
  { src: '/images/categories/kongu-wedding.jpg', alt: 'Wedding couple', pos: 'center 20%', label: 'Weddings' },
  { src: '/images/bridal-portrait-red-lehenga.png', alt: 'Bridal portrait', pos: 'center 15%', label: 'Bridal Portraits' },
  { src: '/images/haldi-ceremony.png', alt: 'Haldi ceremony', pos: 'center 30%', label: 'Ceremonies' },
  { src: '/images/categories/newborn-photography.png', alt: 'Newborn photoshoot', pos: '45% center', label: 'Family & Kids' },
  { src: '/images/instagram/tj_insta_6.jpg', alt: 'Fashion portrait', pos: 'center 25%', label: 'Fashion & Studio' },
];

export const STUDIO_STATS = [
  { value: '17', label: 'Shoot Categories' },
  { value: '900+', label: 'Weddings Covered' },
  { value: '4', label: 'Countries' },
];

export const SAFE_OBJECT_POSITIONS: Record<string, string> = {
  wedding: 'center 8%',
  'pre-wedding': 'center top',
  engagement: 'center 4%',
  reception: 'center 8%',
  haldi: 'center 18%',
  mehndi: 'center center',
  sangeet: 'center 10%',
  'baby-shower': '50% 6%',
  maternity: '42% 12%',
  newborn: '48% top',
  birthday: 'center 35%',
  fashion: 'center top',
  corporate: 'center center',
  'traditional-portrait': 'center top',
  anniversary: 'center 10%',
  housewarming: 'center 18%',
  festival: 'center top',
};

export function getSafeObjectPosition(id: string, fallback?: string): string {
  return SAFE_OBJECT_POSITIONS[id] ?? fallback ?? 'center 15%';
}

export function getServiceIcon(category: string): LucideIcon {
  return SERVICE_ICONS[category] ?? Camera;
}

export function enquiryHref(title: string): string {
  return `/booking?notes=${encodeURIComponent(`Enquiry: ${title}`)}`;
}

export function whatsappEnquiryHref(title?: string): string {
  const msg = title
    ? `Hello TJ, I would like to enquire about ${title} with Stories by TJ.`
    : 'Hello TJ, I would like to enquire about photography services and availability with Stories by TJ.';
  return `https://wa.me/${STUDIO_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
}
