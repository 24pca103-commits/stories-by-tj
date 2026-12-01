import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Baby,
  Briefcase,
  Cake,
  CalendarHeart,
  Camera,
  Flower2,
  Gem,
  Gift,
  GraduationCap,
  Heart,
  HeartHandshake,
  Home,
  MapPin,
  Music,
  PartyPopper,
  Shirt,
  Sparkles,
  Sun,
  User,
  type LucideIcon,
} from 'lucide-react';
import { EVENT_CATEGORIES } from '@/data/studioData';

const ICONS: Record<string, LucideIcon> = {
  Baby, Briefcase, Cake, CalendarHeart, Flower2, Gem, Gift, GraduationCap, Heart,
  HeartHandshake, Home, MapPin, Music, PartyPopper, Shirt, Sparkles, Sun, User,
};

/**
 * Grid of every event type the studio photographs.
 * Cards with a studio photo show it; the rest show a branded icon tile until photos are added
 * (set `image` on the entry in EVENT_CATEGORIES).
 */
export default function EventCategoryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
      {EVENT_CATEGORIES.map((cat) => {
        const Icon = ICONS[cat.icon] ?? Camera;
        return (
          <Link
            key={cat.id}
            href={`/booking?notes=${encodeURIComponent(`Enquiry: ${cat.title}`)}`}
            className="group relative flex flex-col bg-white border border-[#EAE4DC] overflow-hidden shadow-sm hover:shadow-lg hover:border-[#A5282C] transition-all duration-300"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1B1414]">
              {cat.image ? (
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 16vw"
                  style={{ objectPosition: cat.imagePosition ?? 'center' }}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#2A1A1B] via-[#1B1414] to-[#3A1416] text-[#F2C4C6]">
                  <span className="w-14 h-14 rounded-full border border-[#A5282C]/60 bg-white/5 flex items-center justify-center">
                    <Icon className="w-6 h-6" strokeWidth={1.5} />
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">Gallery coming soon</span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-[#A5282C] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="p-3 sm:p-4 flex-1 flex flex-col text-center">
              <h3 className="font-serif text-sm sm:text-base text-[#171717] leading-snug group-hover:text-[#A5282C] transition-colors">
                {cat.title}
              </h3>
              <p className="mt-1.5 text-[11px] sm:text-xs text-[#5A5652] font-light leading-relaxed">
                {cat.description}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
