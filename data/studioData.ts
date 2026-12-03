import {
  PortfolioItem,
  ServiceItem,
  PackageTier,
  Testimonial,
  WeddingStory,
  TeamMember,
  BlogPost
} from '@/types';

export const STUDIO_INFO = {
  name: 'STORIES BY TJ',
  tagline: 'Where Every Frame Becomes Forever.',
  subtagline: 'Photography & Videography Studio',
  address: 'Stories by TJ Studio • Coimbatore, Tamil Nadu 641001, India',
  phone: '+91 76672 79175',
  whatsapp: '917667279175',
  whatsappDisplay: '+91 76672 79175',
  email: 'concierge@storiesbytj.com',
  workingHours: 'Mon - Sun: 09:00 AM – 09:00 PM',
  foundedYear: '2016',
  weddingsCaptured: '900+ Weddings',
  countriesVisited: 'Tamil Nadu & Destination Shoots',
  googleMapsUrl: 'https://www.google.com/maps/place/Stories+by+TJ/@11.0434,76.9214251,741m/data=!3m1!1e3!4m12!1m5!3m4!2zMTHCsDAyJzM2LjIiTiA3NsKwNTUnMjYuNCJF!8m2!3d11.0433889!4d76.924!3m5!1s0x3ba859fd63e1c783:0x260bf3421eb9ff35!8m2!3d11.0431464!4d76.9236625!16s%2Fg%2F11vm122tht',
  coordinates: '11.0431° N, 76.9237° E',
  city: 'Coimbatore, Tamil Nadu',
  socials: {
    instagram: 'https://www.instagram.com/stories_by_tj/',
    whatsapp: 'https://wa.me/917667279175',
    pinterest: 'https://pinterest.com/storiesbytj',
    vimeo: 'https://vimeo.com/storiesbytj',
    facebook: 'https://facebook.com/storiesbytj',
  }
};

// Main photography categories (home page cards, footer, booking form, portfolio filters)
export const CATEGORIES_DATA = [
  {
    id: 'wedding',
    title: 'Wedding Photography',
    subtitle: 'Candid and traditional coverage of your wedding day, from muhurtham to reception.',
    imageUrl: '/images/instagram/tj_insta_1.jpg',
    count: '380+ Weddings',
    path: '/portfolio?category=wedding'
  },
  {
    id: 'pre-wedding',
    title: 'Pre-Wedding Photography',
    subtitle: 'Relaxed couple shoots at outdoor locations, with natural light and candid moments.',
    imageUrl: '/images/instagram/tj_insta_3.jpg',
    count: '240+ Sessions',
    path: '/portfolio?category=pre-wedding'
  },
  {
    id: 'portrait',
    title: 'Bridal Portraits',
    subtitle: 'Studio and location portraits of the bride in her wedding outfit and jewellery.',
    imageUrl: '/images/bridal-portrait-red-lehenga.png',
    count: '520+ Portraits',
    path: '/portfolio?category=portrait'
  },
  {
    id: 'fashion',
    title: 'Fashion Photography',
    subtitle: 'Saree, lehenga and designer outfit shoots for models, designers and boutiques.',
    imageUrl: '/images/instagram/tj_insta_5.jpg',
    count: '150+ Shoots',
    path: '/portfolio?category=fashion'
  },
  {
    id: 'event',
    title: 'Ceremonies & Events',
    subtitle: 'Haldi, mehndi, sangeet, seemantham and other family functions.',
    imageUrl: '/images/categories/ceremonies-events.png',
    count: '280+ Events',
    path: '/portfolio?category=event'
  },
  {
    id: 'commercial',
    title: 'Product Photography',
    subtitle: 'Clean, well-lit product photos for brands, catalogues and online stores.',
    imageUrl: '/images/categories/product-photography.png',
    count: '110+ Projects',
    path: '/portfolio?category=commercial'
  }
];

// The 17 event types we photograph (Services page grid).
// `image` is a studio photo from the Stories by TJ portfolio; where we don't have
// a suitable photo yet, it is left empty and the card shows an icon instead.
export type EventGroup = 'weddings' | 'ceremonies' | 'family' | 'portraits';

export interface EventCategory {
  id: string;
  group: EventGroup;
  title: string;
  description: string;
  icon: string;
  image?: string;
  imagePosition?: string;
}

export const EVENT_CATEGORIES: EventCategory[] = [
  { id: 'wedding', group: 'weddings', title: 'Wedding Photography', description: 'Full coverage of rituals, family moments and portraits on your wedding day.', icon: 'Heart', image: '/images/instagram/tj_insta_7_cropped.jpg', imagePosition: 'center 20%' },
  { id: 'pre-wedding', group: 'weddings', title: 'Pre-Wedding Photography', description: 'Outdoor couple shoots at a location of your choice before the wedding.', icon: 'MapPin', image: '/images/instagram/tj_insta_4.jpg', imagePosition: 'center top' },
  { id: 'engagement', group: 'weddings', title: 'Engagement Photography', description: 'Ring exchange, family blessings and couple portraits.', icon: 'Gem', image: '/images/instagram/tj_insta_9.jpg', imagePosition: 'center 20%' },
  { id: 'reception', group: 'weddings', title: 'Reception Photography', description: 'Stage portraits, guest greetings and evening celebrations.', icon: 'Sparkles', image: '/images/instagram/tj_insta_8.jpg', imagePosition: 'center 25%' },
  { id: 'haldi', group: 'ceremonies', title: 'Haldi Ceremony', description: 'Colourful, candid coverage of the haldi and mangala snanam.', icon: 'Sun', image: '/images/haldi-ceremony.png', imagePosition: 'center 30%' },
  { id: 'mehndi', group: 'ceremonies', title: 'Mehndi Ceremony', description: 'Close-up details of mehndi designs and the fun around it.', icon: 'Flower2', image: '/images/categories/mehndi-ceremony.png', imagePosition: 'center' },
  { id: 'sangeet', group: 'ceremonies', title: 'Sangeet Ceremony', description: 'Music, dance performances and family celebrations.', icon: 'Music', image: '/images/categories/sangeet-ceremony.png', imagePosition: '35% center' },
  { id: 'baby-shower', group: 'ceremonies', title: 'Baby Shower (Seemantham)', description: 'Traditional seemantham and valaikappu rituals with family.', icon: 'Gift', image: '/images/categories/baby-shower.png', imagePosition: 'center 30%' },
  { id: 'maternity', group: 'family', title: 'Maternity Photography', description: 'Elegant maternity portraits in studio or outdoors.', icon: 'HeartHandshake', image: '/images/categories/maternity-photography.png', imagePosition: '38% center' },
  { id: 'newborn', group: 'family', title: 'Newborn Photography', description: 'Safe, gentle newborn shoots with simple props and soft light.', icon: 'Baby', image: '/images/categories/newborn-photography.png', imagePosition: '45% center' },
  { id: 'birthday', group: 'family', title: 'Birthday Photography', description: 'Cake cutting, decorations, games and candid guest moments.', icon: 'Cake', image: '/images/categories/birthday-photography.png', imagePosition: 'center 40%' },
  { id: 'fashion', group: 'portraits', title: 'Fashion Photography', description: 'Model, designer and boutique shoots in studio or on location.', icon: 'Shirt', image: '/images/instagram/tj_insta_6.jpg', imagePosition: 'center 25%' },
  { id: 'corporate', group: 'portraits', title: 'Corporate Event Photography', description: 'Conferences, launches, award nights and team photos.', icon: 'Briefcase', image: '/images/categories/corporate-event.png', imagePosition: 'center' },
  { id: 'traditional-portrait', group: 'portraits', title: 'Traditional Portrait Photography', description: 'Studio portraits in traditional sarees, silks and jewellery.', icon: 'User', image: '/images/categories/traditional-portrait.png', imagePosition: 'center 20%' },
  { id: 'anniversary', group: 'family', title: 'Anniversary Photography', description: 'Couple and family portraits to celebrate your milestone.', icon: 'CalendarHeart', image: '/images/instagram/tj_insta_1.jpg', imagePosition: 'center 25%' },
  { id: 'housewarming', group: 'ceremonies', title: 'Housewarming Photography', description: 'Griha pravesam pooja, rituals and family gatherings.', icon: 'Home', image: '/images/categories/housewarming.png', imagePosition: 'center 35%' },
  { id: 'festival', group: 'ceremonies', title: 'Festival Photography', description: 'Festival celebrations, poojas and community events.', icon: 'PartyPopper', image: '/images/instagram/tj_insta_11.jpg', imagePosition: 'center 15%' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Kongu Wedding in Coimbatore',
    category: 'wedding',
    categoryLabel: 'Wedding Photography',
    imageUrl: '/images/categories/kongu-wedding.jpg',
    aspectRatio: 'portrait',
    location: 'Coimbatore, Tamil Nadu',
    year: '2024',
    client: 'Siddharth & Ananya',
    description: 'A traditional South Indian wedding with silk sarees, family blessings and natural light portraits.',
    tags: ['Coimbatore', 'Wedding', 'South Indian', 'Kanjeevaram'],
    featured: true
  },
  {
    id: 'p2',
    title: 'Studio Saree Portrait',
    category: 'portrait',
    categoryLabel: 'Bridal Portraits',
    imageUrl: '/images/instagram/tj_insta_5.jpg',
    aspectRatio: 'portrait',
    location: 'Stories by TJ Studio, Coimbatore',
    year: '2024',
    client: 'Pooja Sundaram',
    description: 'A studio portrait with warm, directional lighting and a simple dark backdrop.',
    tags: ['Portrait', 'Studio', 'Saree', 'Low-Key Lighting'],
    featured: true
  },
  {
    id: 'p3',
    title: 'Kerala Pre-Wedding Shoot',
    category: 'pre-wedding',
    categoryLabel: 'Pre-Wedding Photography',
    imageUrl: '/images/instagram/tj_insta_3.jpg',
    aspectRatio: 'portrait',
    location: 'Kerala Backwaters',
    year: '2024',
    client: 'Adithya & Meenakshi',
    description: 'An outdoor couple shoot by the water with candid moments and soft evening light.',
    tags: ['Pre-Wedding', 'Kerala', 'Outdoor', 'Couple'],
    featured: true
  },
  {
    id: 'p4',
    title: 'Kids Wear Product Shoot',
    category: 'commercial',
    categoryLabel: 'Product Photography',
    imageUrl: '/images/categories/product-photography.png',
    aspectRatio: 'portrait',
    location: 'Stories by TJ Studio, Coimbatore',
    year: '2024',
    client: 'Kids Wear Brand',
    description: 'Styled product photos of kids footwear and clothing with soft light and clean detail.',
    tags: ['Product', 'Footwear', 'Kids Wear', 'Catalogue'],
    featured: true
  },
  {
    id: 'p5',
    title: 'Wedding Rituals at the Mandapam',
    category: 'event',
    categoryLabel: 'Ceremonies & Events',
    imageUrl: '/images/instagram/tj_insta_7_cropped.jpg',
    aspectRatio: 'portrait',
    location: 'Coimbatore, Tamil Nadu',
    year: '2024',
    client: 'Karthik & Deepa',
    description: 'Candid photos of the thali ceremony, akshadhai blessings and family emotions.',
    tags: ['Thali Ceremony', 'Mandapam', 'Rituals', 'Candid'],
    featured: true
  },
  {
    id: 'p6',
    title: 'Saree Fashion Shoot',
    category: 'fashion',
    categoryLabel: 'Fashion Photography',
    imageUrl: '/images/instagram/tj_insta_6.jpg',
    aspectRatio: 'portrait',
    location: 'Stories by TJ Studio, Coimbatore',
    year: '2024',
    client: 'Rhea',
    description: 'A fashion shoot with dramatic light and shadow to highlight the saree fabric.',
    tags: ['Fashion', 'Saree', 'Studio', 'Editorial'],
    featured: true
  },
  {
    id: 'p7',
    title: 'Couple Portraits',
    category: 'wedding',
    categoryLabel: 'Wedding Photography',
    imageUrl: '/images/instagram/tj_insta_2.jpg',
    aspectRatio: 'portrait',
    location: 'Coimbatore, Tamil Nadu',
    year: '2024',
    client: 'Siddharth & Ananya',
    description: 'Natural, candid couple portraits in soft morning light.',
    tags: ['Coimbatore', 'Candid', 'Couple Portrait'],
    featured: true
  },
  {
    id: 'p8',
    title: 'Sunset Silhouette Shoot',
    category: 'pre-wedding',
    categoryLabel: 'Pre-Wedding Photography',
    imageUrl: '/images/instagram/tj_insta_4.jpg',
    aspectRatio: 'portrait',
    location: 'Kerala Backwaters',
    year: '2024',
    client: 'Adithya & Meenakshi',
    description: 'Silhouette photos of the couple against the setting sun.',
    tags: ['Kerala', 'Golden Hour', 'Silhouette'],
    featured: false
  },
  {
    id: 'p9',
    title: 'Reception Couple Portrait',
    category: 'event',
    categoryLabel: 'Ceremonies & Events',
    imageUrl: '/images/instagram/tj_insta_8.jpg',
    aspectRatio: 'portrait',
    location: 'Coimbatore, Tamil Nadu',
    year: '2024',
    client: 'Karthik & Deepa',
    description: 'An evening couple portrait in front of the reception floral arch.',
    tags: ['Reception', 'Couple', 'Evening'],
    featured: false
  },
  {
    id: 'p10',
    title: 'Engagement Portraits',
    category: 'wedding',
    categoryLabel: 'Wedding Photography',
    imageUrl: '/images/instagram/tj_insta_9.jpg',
    aspectRatio: 'portrait',
    location: 'Coimbatore, Tamil Nadu',
    year: '2024',
    client: 'Varun & Swetha',
    description: 'Couple portraits from the engagement, in colour and black & white.',
    tags: ['Coimbatore', 'Engagement', 'Couple'],
    featured: false
  },
  {
    id: 'p11',
    title: 'Traditional Studio Portrait',
    category: 'portrait',
    categoryLabel: 'Bridal Portraits',
    imageUrl: '/images/instagram/tj_insta_12.jpg',
    aspectRatio: 'portrait',
    location: 'Stories by TJ Studio, Coimbatore',
    year: '2024',
    client: 'Divya',
    description: 'A traditional silk saree portrait with soft studio lighting.',
    tags: ['Portrait', 'Silk Saree', 'Studio'],
    featured: false
  },
  {
    id: 'p12',
    title: 'Seemantham Couple Shoot',
    category: 'event',
    categoryLabel: 'Ceremonies & Events',
    imageUrl: '/images/instagram/tj_insta_13.jpg',
    aspectRatio: 'portrait',
    location: 'Coimbatore, Tamil Nadu',
    year: '2024',
    client: 'Arun & Kavitha',
    description: 'Couple portraits from a seemantham (baby shower) celebration.',
    tags: ['Seemantham', 'Baby Shower', 'Couple'],
    featured: false
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'wedding-photography',
    title: 'Wedding Photography',
    category: 'wedding',
    tagline: 'Every ritual, emotion and family moment from your wedding day.',
    description: 'We cover your wedding from the morning rituals to the reception, mixing candid photos with posed family and couple portraits.',
    deliverables: [
      'Full-day or multi-day coverage',
      'Two photographers + drone (where permitted)',
      '800+ edited high-resolution photos',
      'Premium printed wedding album (40 pages)',
      'Online gallery with full-resolution downloads',
      'Sneak-peek photos within 48 hours'
    ],
    imageUrl: '/images/instagram/tj_insta_1.jpg',
    heroImage: '/images/instagram/tj_insta_1.jpg',
    startingPrice: '₹65,000',
    features: ['Candid + Traditional', 'Professional Editing', 'Drone Coverage', 'Travel Available']
  },
  {
    id: 'pre-wedding-cinematics',
    title: 'Pre-Wedding Photography',
    category: 'pre-wedding',
    tagline: 'A relaxed couple shoot at a location you love.',
    description: 'We help you choose a location, plan outfits and pick the best light, so your pre-wedding photos feel natural and fun.',
    deliverables: [
      'Up to 8 hours on location',
      'Multiple outfit changes',
      'Drone photos (where permitted)',
      '200+ edited high-resolution photos',
      '25 printed photos in a keepsake box'
    ],
    imageUrl: '/images/instagram/tj_insta_3.jpg',
    heroImage: '/images/instagram/tj_insta_4.jpg',
    heroPosition: 'center 0%',
    startingPrice: '₹25,000',
    features: ['Location Planning', 'Makeup Artist on Request', 'Sunset Sessions']
  },
  {
    id: 'fine-art-portraits',
    title: 'Portrait Photography',
    category: 'portrait',
    tagline: 'Bridal, traditional and personal portraits in studio or on location.',
    description: 'Portrait sessions in our Coimbatore studio or at a location of your choice, with professional lighting and posing guidance.',
    deliverables: [
      '3-hour studio or location session',
      'Outfit and styling guidance',
      'Natural skin retouching',
      '40 edited high-resolution photos',
      'One large canvas print'
    ],
    imageUrl: '/images/instagram/tj_insta_12.jpg',
    heroImage: '/images/bridal-portrait-red-lehenga.png',
    heroPosition: 'center 15%',
    startingPrice: '₹12,000',
    features: ['Studio Lighting', 'Posing Guidance', 'Print Options']
  },
  {
    id: 'fashion-editorial',
    title: 'Fashion Photography',
    category: 'fashion',
    tagline: 'Outfit and model shoots for designers, boutiques and brands.',
    description: 'Lookbook, catalogue and social media shoots with planned lighting, styling and a fast editing workflow.',
    deliverables: [
      'Full-day studio or location shoot',
      'Live photo review during the shoot',
      'Commercial usage rights',
      'Print-ready and web-ready files',
      'Behind-the-scenes video clips'
    ],
    imageUrl: '/images/instagram/tj_insta_5.jpg',
    heroImage: '/images/instagram/tj_insta_6.jpg',
    startingPrice: '₹35,000',
    features: ['Live Review', 'Full Crew', 'Commercial Rights']
  },
  {
    id: 'luxury-events',
    title: 'Event Photography',
    category: 'event',
    tagline: 'Family functions, ceremonies and corporate events.',
    description: 'Haldi, mehndi, sangeet, seemantham, birthdays and corporate events, covered quietly without interrupting your guests.',
    deliverables: [
      'One or more photographers',
      'Quick edits of key photos on the same day',
      'Group and stage photos',
      'Online gallery with QR code for guests',
      'Printed event photo book'
    ],
    imageUrl: '/images/instagram/tj_insta_7_cropped.jpg',
    heroImage: '/images/instagram/tj_insta_13.jpg',
    startingPrice: '₹28,000',
    features: ['Low-Light Coverage', 'Same-Day Edits', 'Group Photos']
  },
  {
    id: 'commercial-product',
    title: 'Product Photography',
    category: 'commercial',
    tagline: 'Clear, detailed photos of your products for print and online.',
    description: 'Footwear, clothing and other product photos with controlled lighting, accurate colours and clean backgrounds.',
    deliverables: [
      'High-detail product photos',
      'White or transparent background versions',
      'Dust and blemish clean-up',
      'Full commercial usage rights',
      'Crops for websites, marketplaces and print'
    ],
    imageUrl: '/images/categories/product-photography.png',
    heroImage: '/images/categories/product-photography.png',
    heroPosition: 'center 60%',
    startingPrice: '₹15,000',
    features: ['Close-Up Detail', 'Accurate Colours', 'E-commerce Ready']
  }
];

export const PACKAGES_DATA: PackageTier[] = [
  {
    id: 'silver',
    name: 'Silver',
    badge: 'Essential',
    tagline: 'For small weddings, receptions and single-day events.',
    price: '₹65,000',
    originalPrice: '₹78,000',
    duration: '6 Hours Coverage',
    photographers: '1 Lead Photographer',
    editedPhotos: '350+ Edited Photos',
    turnaroundTime: '3-4 Weeks Delivery',
    isPopular: false,
    idealFor: 'Small Ceremonies, Receptions & Engagements',
    includes: [
      '6 hours of coverage',
      'One lead photographer',
      '350+ edited high-resolution photos',
      'Online gallery (5-year hosting)',
      'Print rights for personal use',
      '25 preview photos within 48 hours',
      'Pre-event planning call'
    ]
  },
  {
    id: 'gold',
    name: 'Gold',
    badge: 'Most Popular',
    tagline: 'Our most-booked package for full wedding days.',
    price: '₹1,25,000',
    originalPrice: '₹1,45,000',
    duration: '10 Hours Coverage',
    photographers: '2 Photographers + Drone',
    editedPhotos: '650+ Edited Photos',
    turnaroundTime: '2-3 Weeks Delivery',
    isPopular: true,
    idealFor: 'Full Wedding Days & Large Events',
    includes: [
      '10 hours of coverage',
      'Lead photographer + second photographer',
      'Drone photos (weather and venue permitting)',
      'Free 2-hour pre-wedding shoot',
      '650+ edited high-resolution photos',
      '12x12 wedding album (30 pages)',
      'Two 8x8 albums for parents',
      'Online gallery with full-resolution downloads',
      '50 preview photos within 48 hours'
    ]
  },
  {
    id: 'platinum',
    name: 'Platinum',
    badge: 'Complete Coverage',
    tagline: 'Complete coverage for multi-day weddings and destination events.',
    price: '₹2,50,000',
    originalPrice: '₹2,95,000',
    duration: 'Multi-Day Coverage',
    photographers: '3 Photographers + Drone + On-Site Editor',
    editedPhotos: '1,100+ Edited Photos',
    turnaroundTime: '10-Day Priority Delivery',
    isPopular: false,
    idealFor: 'Multi-Day & Destination Weddings',
    includes: [
      'Multi-day coverage: pre-wedding events, wedding day and reception',
      'Full team: lead photographer, 2 photographers, drone pilot and on-site editor',
      'Travel included for destination events',
      'Free pre-wedding shoot at a location of your choice',
      '1,100+ edited high-resolution photos',
      '14x14 premium leather album (50 pages)',
      'Four parent albums + 10 framed prints',
      'Wooden keepsake box with USB drive',
      'Same-day slideshow at the reception'
    ]
  }
];

// NOTE: placeholder testimonials from the original template — replace with real client reviews.
export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Genevieve & Alistair Vance',
    roleOrEvent: 'Wedding at Lake Como',
    date: 'September 2024',
    rating: 5,
    quote: 'Stories by TJ captured every emotion of our wedding day. Looking through our album brought our families to tears. Every photo feels natural and personal.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    weddingLocation: 'Lake Como, Italy',
    photoUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 't2',
    clientName: 'Sophia & Marcus Rothschild',
    roleOrEvent: 'Wedding in Chantilly',
    date: 'June 2024',
    rating: 5,
    quote: 'From the first meeting to the final delivery, the team was professional and easy to work with. They handled our 400-guest wedding calmly and still caught all the small, candid moments.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    weddingLocation: 'Chantilly, France',
    photoUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 't3',
    clientName: 'Alexander & Elena Montgomery',
    roleOrEvent: 'Multi-Day Wedding Celebration',
    date: 'August 2024',
    rating: 5,
    quote: 'Their use of natural light and composition is excellent. We booked the Platinum package, and the same-day slideshow at our reception surprised all our guests.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    weddingLocation: 'Tuscany, Italy',
    photoUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 't4',
    clientName: 'Valerie K. Moreau',
    roleOrEvent: 'Brand Owner',
    date: 'November 2024',
    rating: 5,
    quote: 'Photographing products needs careful control of light and reflections. Stories by TJ delivered product photos that helped our festive collection sell out quickly.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    weddingLocation: 'Product Shoot',
    photoUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80'
  }
];

export const WEDDING_STORIES_DATA: WeddingStory[] = [
  {
    id: 'ws-1',
    slug: 'siddharth-and-ananya-coimbatore',
    couple: 'Siddharth & Ananya',
    title: 'A Kongu Wedding in Coimbatore',
    date: 'November 8, 2024',
    location: 'Coimbatore, Tamil Nadu',
    coverImage: '/images/categories/kongu-wedding.jpg',
    gallery: [
      '/images/categories/kongu-wedding.jpg',
      '/images/instagram/tj_insta_2.jpg',
      '/images/instagram/tj_insta_9.jpg',
      '/images/instagram/tj_insta_10.jpg',
    ],
    synopsis: 'In a pink silk saree and a traditional cream outfit with turban and flower garlands, Siddharth & Ananya were married in Coimbatore, surrounded by family and friends.',
    ceremonyDetails: 'Traditional Kongu Wedding • Candid & Traditional Photos • 600 Guests',
    quote: 'Stories by TJ captured every laugh, prayer and happy tear. The photos are full of warmth and we love them.',
    vibe: 'South Indian Tradition, Silk Sarees, Candid Moments'
  },
  {
    id: 'ws-2',
    slug: 'adithya-and-meenakshi-kerala-sunset',
    couple: 'Adithya & Meenakshi',
    title: 'A Sunset Wedding in Kerala',
    date: 'July 8, 2024',
    location: 'Kerala Backwaters',
    coverImage: '/images/instagram/tj_insta_3.jpg',
    gallery: [
      '/images/instagram/tj_insta_3.jpg',
      '/images/instagram/tj_insta_4.jpg',
      '/images/instagram/tj_insta_11.jpg',
      '/images/instagram/tj_insta_12.jpg',
    ],
    synopsis: 'Adithya and Meenakshi had a small wedding by the backwaters, with palm trees, floating lamps and evening sunlight.',
    ceremonyDetails: 'Outdoor Ceremony • Golden Hour Photos • 250 Guests',
    quote: 'We wanted natural photos, not stiff poses. TJ understood us and gave us photos our families will treasure.',
    vibe: 'Outdoor, Sunset Light, Warm Colours'
  },
  {
    id: 'ws-3',
    slug: 'karthik-and-deepa-mandapam-grandeur',
    couple: 'Karthik & Deepa',
    title: 'A Traditional Temple Wedding',
    date: 'November 20, 2024',
    location: 'Coimbatore, Tamil Nadu',
    coverImage: '/images/instagram/tj_insta_7_cropped.jpg',
    gallery: [
      '/images/instagram/tj_insta_7_cropped.jpg',
      '/images/instagram/tj_insta_8.jpg',
      '/images/instagram/tj_insta_10.jpg',
      '/images/instagram/tj_insta_1.jpg',
    ],
    synopsis: 'A traditional Tamil wedding with nadaswaram music, akshadhai blessings and the thali ceremony.',
    ceremonyDetails: 'Temple Mandapam • Nadaswaram • 400 Guests',
    quote: 'The bridal portraits and the thali-tying moment were captured perfectly. Stories by TJ are great at capturing real emotions.',
    vibe: 'Temple Wedding, Traditional Jewellery, Kongu Customs'
  }
];

// NOTE: team names, photos and bios are placeholders from the original template — replace with the real team.
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Gokulnath M',
    role: 'Founder & CEO',
    experience: '14+ Years in Wedding Photography',
    bio: 'Founder of Stories by TJ, known for candid storytelling, natural-light portraits and capturing real emotions. He has photographed weddings and events across 4 countries.',
    imageUrl: '/images/gokulnath-m.jpg',
    specialty: ['Wedding Photography', 'Couple Portraits', 'Candid Moments'],
    favoriteGear: 'Sony A1 & Leica M11 with 35mm & 85mm lenses',
    instagram: '@stories_by_tj'
  },
  {
    id: 'tm-2',
    name: 'Valentina Rossi-Morales',
    role: 'Senior Wedding Photographer',
    experience: '12 Years in Wedding Photography',
    bio: 'A photojournalist with a great eye for expressions, quiet glances and natural moments during celebrations.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    specialty: ['Candid Photography', 'Bridal Portraits', 'Location Scouting'],
    favoriteGear: 'Sony A1 with 50mm f/1.2 & 85mm f/1.4',
    instagram: '@valentinarossi.lens'
  },
  {
    id: 'tm-3',
    name: 'Julian Thorne',
    role: 'Fashion & Product Photographer',
    experience: '11 Years in Fashion & Product Photography',
    bio: 'Specialises in studio lighting and clean compositions for fashion shoots and product photography.',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    specialty: ['Fashion Photography', 'Studio Lighting', 'Product Photography'],
    favoriteGear: 'Canon EOS R5C & Broncolor studio lights',
    instagram: '@julianthorne.studio'
  },
  {
    id: 'tm-4',
    name: 'Seraphina Kovač',
    role: 'Photo Editor & Colour Specialist',
    experience: '9 Years in Photo Editing & Colour Grading',
    bio: 'Edits and colour-corrects every photo we deliver, keeping skin tones natural and colours accurate for print.',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    specialty: ['Retouching', 'Colour Correction', 'Print Preparation'],
    favoriteGear: 'EIZO ColorEdge 4K & Wacom Cintiq Pro 32',
    instagram: '@seraphina.retouch'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'bp-1',
    slug: 'golden-hour-lighting-secrets-for-luxury-weddings',
    title: 'Golden Hour: How to Get the Best Light for Your Wedding Photos',
    excerpt: 'Why the hour before sunset gives the most flattering portraits, and how to plan your wedding schedule around it.',
    category: 'Photography Tips',
    readTime: '6 min read',
    date: 'October 12, 2024',
    author: {
      name: 'Aurélien de Saint-Germain',
      role: 'Creative Director',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    tags: ['Golden Hour', 'Lighting', 'Wedding Schedule', 'Portraits'],
    content: [
      'Shortly before sunset, the sun sits low in the sky. Harsh midday light turns soft and warm, which flatters skin tones and brings out the colours in silk sarees and jewellery.',
      'At Stories by TJ, we plan for this light in advance. Before the wedding, we visit the venue and check where and when the best light will fall.',
      'We suggest keeping a 30–45 minute break between the ceremony and the reception for couple portraits. It gives you time to relax away from the crowd while we take natural, unhurried photos.',
      'With soft backlight and a wide aperture, the background blurs into a warm glow and the couple stands out clearly — simple, beautiful portraits you will love for years.'
    ]
  },
  {
    id: 'bp-2',
    slug: 'curating-your-heirloom-wedding-album',
    title: 'Why a Printed Wedding Album Is Still Worth It',
    excerpt: 'Digital files are easy to lose. A well-made printed album keeps your wedding photos safe and easy to enjoy for years.',
    category: 'Albums & Prints',
    readTime: '5 min read',
    date: 'September 28, 2024',
    author: {
      name: 'Seraphina Kovač',
      role: 'Photo Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    tags: ['Wedding Albums', 'Printing', 'Photo Storage'],
    content: [
      'Online galleries are great for sharing photos quickly with friends and family, but files on phones and hard drives are easy to forget or lose.',
      'Our albums are printed on high-quality archival paper and bound with durable covers, so the photos keep their colour and detail for many years.',
      'Sitting down with family and turning the pages of a printed album is a very different experience from scrolling on a screen.',
      'An album is the simplest way to make sure your wedding photos are seen and enjoyed, not just stored.'
    ]
  },
  {
    id: 'bp-3',
    slug: 'destination-wedding-logistics-lake-como-to-paris',
    title: 'Planning a Destination Wedding Shoot',
    excerpt: 'Practical tips for couples planning a wedding or pre-wedding shoot away from home.',
    category: 'Planning Guides',
    readTime: '8 min read',
    date: 'August 19, 2024',
    author: {
      name: 'Valentina Rossi-Morales',
      role: 'Senior Photographer',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    tags: ['Destination Wedding', 'Planning', 'Travel'],
    content: [
      'A wedding away from home is exciting, but venues, permits and travel need careful planning.',
      'We recommend working with a local planner who knows the venues and rules. Check photography permissions and timing restrictions early.',
      'Plan a short pre-wedding shoot a day or two before the event. It helps you get comfortable in front of the camera and gives us time to learn the location.'
    ]
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation',
    subtitle: 'Understanding Your Needs',
    imageUrl: '/images/instagram/tj_insta_10.jpg',
    description: 'We meet at our Coimbatore studio or on a video call to discuss your event, family traditions, muhurtham timings and the style of photos you like.'
  },
  {
    step: '02',
    title: 'Planning & Venue Check',
    subtitle: 'Lighting & Shot Planning',
    imageUrl: '/images/instagram/tj_insta_3.jpg',
    description: 'We coordinate with your decor team, check the venue lighting and plan the key shots for every ritual.'
  },
  {
    step: '03',
    title: 'The Event Day',
    subtitle: 'Candid & Planned Coverage',
    imageUrl: '/images/instagram/tj_insta_1.jpg',
    description: 'We capture the rituals and candid moments quietly, and guide you through couple and family portraits.'
  },
  {
    step: '04',
    title: 'Editing & Delivery',
    subtitle: 'Edited Photos & Albums',
    imageUrl: '/images/instagram/tj_insta_6.jpg',
    description: 'Every photo is edited and colour-corrected, then delivered in an online gallery and a printed album.'
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: 'Camera',
    title: 'Experienced Photographers',
    description: 'Years of wedding and event experience, professional cameras, backup equipment and travel-ready teams.'
  },
  {
    icon: 'Sparkles',
    title: 'Candid Storytelling',
    description: 'We go beyond posed photos and capture the real moments and emotions of your day.'
  },
  {
    icon: 'Sliders',
    title: 'Careful Editing',
    description: 'Every photo is edited by hand with natural skin tones and consistent colours — no harsh filters.'
  },
  {
    icon: 'Gem',
    title: 'Personal Service',
    description: 'A planned timeline, direct communication with the photographer and help with your album design.'
  }
];
