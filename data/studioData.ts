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
  address: 'Stories by TJ Studio Gallery • Coimbatore, Tamil Nadu 641001, India',
  phone: '+91 76672 79175',
  whatsapp: '917667279175',
  whatsappDisplay: '+91 76672 79175',
  email: 'concierge@storiesbytj.com',
  workingHours: 'Mon - Sun: 09:00 AM – 09:00 PM',
  foundedYear: '2016',
  awardsCount: '45+ Photography Awards',
  weddingsCaptured: '900+ Weddings',
  countriesVisited: 'Tamil Nadu & Worldwide Destinations',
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

export const CATEGORIES_DATA = [
  {
    id: 'wedding',
    title: 'Traditional & Royal Weddings',
    subtitle: 'Sacred vows, vibrant mandapams & timeless heirloom celebrations.',
    imageUrl: '/images/instagram/tj_insta_1.jpg',
    count: '380+ Weddings',
    path: '/portfolio?category=wedding'
  },
  {
    id: 'pre-wedding',
    title: 'Pre-Wedding & Outdoor Romance',
    subtitle: 'Intimate landscapes and golden-hour sunset chemistry.',
    imageUrl: '/images/instagram/tj_insta_3.jpg',
    count: '240+ Sessions',
    path: '/portfolio?category=pre-wedding'
  },
  {
    id: 'portrait',
    title: 'Couture Bridal Portraits',
    subtitle: 'Graceful Kanjeevaram silks, temple jewelry & regal poise.',
    imageUrl: '/images/instagram/tj_insta_6.jpg',
    count: '520+ Portraits',
    path: '/portfolio?category=portrait'
  },
  {
    id: 'fashion',
    title: 'Festive & Haute Couture',
    subtitle: 'Designer silhouettes, royal lehengas & editorial fashion.',
    imageUrl: '/images/instagram/tj_insta_5.jpg',
    count: '150+ Editorials',
    path: '/portfolio?category=fashion'
  },
  {
    id: 'event',
    title: 'Sacred Rituals & Haldi / Sangeet',
    subtitle: 'Vibrant colors, emotional mangalyam rituals & joyful festivities.',
    imageUrl: '/images/instagram/tj_insta_7_cropped.jpg',
    count: '280+ Celebrations',
    path: '/portfolio?category=event'
  },
  {
    id: 'commercial',
    title: 'Temple Jewelry & Heirloom Gold',
    subtitle: 'Intricate antique gold, silk weaves & master craftsmanship.',
    imageUrl: '/images/gold_jhumka.jpg',
    count: '110+ Campaigns',
    path: '/portfolio?category=commercial'
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'The Royal Kongu Heritage Vows',
    category: 'wedding',
    categoryLabel: 'Traditional & Royal Weddings',
    imageUrl: '/images/instagram/tj_insta_1.jpg',
    aspectRatio: 'portrait',
    location: 'Coimbatore, Tamil Nadu',
    year: '2024',
    client: 'Siddharth & Ananya',
    description: 'An opulent celebration blending sacred South Indian traditions, pink silk drape, and golden hour blessings.',
    tags: ['Coimbatore', 'Royal Wedding', 'South Indian', 'Kanjeevaram'],
    featured: true
  },
  {
    id: 'p2',
    title: 'Temple Heritage Bridal Poise',
    category: 'portrait',
    categoryLabel: 'Couture Bridal Portraits',
    imageUrl: '/images/instagram/tj_insta_5.jpg',
    aspectRatio: 'portrait',
    location: 'Coimbatore Studio Gallery',
    year: '2024',
    client: 'Pooja Sundaram',
    description: 'Pure Kanjeevaram silk drape complemented by heirloom antique temple jewelry and dignified bridal radiance.',
    tags: ['Bridal Portrait', 'Temple Jewelry', 'Silk Saree', 'Fine Art'],
    featured: true
  },
  {
    id: 'p3',
    title: 'Kerala Sunset Nuptials & Romance',
    category: 'pre-wedding',
    categoryLabel: 'Pre-Wedding & Outdoor Romance',
    imageUrl: '/images/instagram/tj_insta_3.jpg',
    aspectRatio: 'portrait',
    location: 'Kerala Backwaters & Sunset',
    year: '2024',
    client: 'Adithya & Meenakshi',
    description: 'Love painted by the setting sun across tranquil waters, candid glances, and tender romance.',
    tags: ['Pre-Wedding', 'Kerala', 'Outdoor', 'Sunset Nuptials'],
    featured: true
  },
  {
    id: 'p4',
    title: 'Antique Temple Gold & Heirloom Gems',
    category: 'commercial',
    categoryLabel: 'Temple Jewelry & Heirloom Gold',
    imageUrl: '/images/gold_jhumka.jpg',
    aspectRatio: 'portrait',
    location: 'Cross Cut Road, Coimbatore',
    year: '2024',
    client: 'Kongu Heritage Jewellers',
    description: 'Intricate 22k handmade antique gold craftsmanship, uncut rubies, fresh jasmine, and temple motifs.',
    tags: ['Commercial', 'Temple Jewelry', 'Heritage Gold', 'Macro'],
    featured: true
  },
  {
    id: 'p5',
    title: 'Sacred Mandapam & Cultural Rites',
    category: 'event',
    categoryLabel: 'Sacred Rituals & Haldi / Sangeet',
    imageUrl: '/images/instagram/tj_insta_7_cropped.jpg',
    aspectRatio: 'portrait',
    location: 'Heritage Mandapam, Tamil Nadu',
    year: '2024',
    client: 'Karthik & Deepa',
    description: 'Deeply emotional wedding rituals rooted in centuries of culture, thali ceremony, and generational blessings.',
    tags: ['Mangalyam', 'Mandap', 'Tradition', 'Culture'],
    featured: true
  },
  {
    id: 'p6',
    title: 'Festive Bridal Silks & Haute Couture',
    category: 'fashion',
    categoryLabel: 'Festive & Haute Couture',
    imageUrl: '/images/instagram/tj_insta_5.jpg',
    aspectRatio: 'portrait',
    location: 'Coimbatore Atelier Gallery',
    year: '2024',
    client: 'Rhea & Gautham',
    description: 'Grand Kanjeevaram silk drape and bespoke regal couture celebrating South Indian royal wedding opulence.',
    tags: ['Couture', 'Silk Saree', 'South Indian', 'Editorial'],
    featured: true
  },
  {
    id: 'p7',
    title: 'Written in the Stars • Couple Harmony',
    category: 'wedding',
    categoryLabel: 'Traditional & Royal Weddings',
    imageUrl: '/images/instagram/tj_insta_2.jpg',
    aspectRatio: 'portrait',
    location: 'Coimbatore, Tamil Nadu',
    year: '2024',
    client: 'Siddharth & Ananya',
    description: 'Tender glances and timeless connection captured in natural diffused morning sunlight.',
    tags: ['Coimbatore', 'Candid', 'Romantic', 'Couple Portrait'],
    featured: true
  },
  {
    id: 'p8',
    title: 'Golden Twilight Backwater Embrace',
    category: 'pre-wedding',
    categoryLabel: 'Pre-Wedding & Outdoor Romance',
    imageUrl: '/images/instagram/tj_insta_4.jpg',
    aspectRatio: 'portrait',
    location: 'Kerala Scenic Backwaters',
    year: '2024',
    client: 'Adithya & Meenakshi',
    description: 'Serene water reflections and intimate conversation as dusk settles over coconut palms.',
    tags: ['Kerala', 'Golden Hour', 'Romantic', 'Fine Art'],
    featured: false
  },
  {
    id: 'p9',
    title: 'Sacred Thali & Blessings Ceremony',
    category: 'event',
    categoryLabel: 'Sacred Rituals & Haldi / Sangeet',
    imageUrl: '/images/instagram/tj_insta_8.jpg',
    aspectRatio: 'portrait',
    location: 'Traditional Mandapam, Coimbatore',
    year: '2024',
    client: 'Karthik & Deepa',
    description: 'The sacred holy knot, shower of yellow akshadhai rice, and profound family emotional bonds.',
    tags: ['Thali', 'Mangalyam', 'Tradition', 'Rituals'],
    featured: false
  },
  {
    id: 'p10',
    title: 'A Promise for Eternity',
    category: 'wedding',
    categoryLabel: 'Traditional & Royal Weddings',
    imageUrl: '/images/instagram/tj_insta_9.jpg',
    aspectRatio: 'portrait',
    location: 'Coimbatore Heritage Lawns',
    year: '2024',
    client: 'Varun & Swetha',
    description: 'Under the open southern sky, exchanging lifelong vows amidst joy and joyous laughter.',
    tags: ['Coimbatore', 'Vows', 'Wedding Nuptials', 'Eternity'],
    featured: false
  },
  {
    id: 'p11',
    title: 'Timeless Bridal Heirloom Portrait',
    category: 'portrait',
    categoryLabel: 'Couture Bridal Portraits',
    imageUrl: '/images/instagram/tj_insta_12.jpg',
    aspectRatio: 'portrait',
    location: 'Stories by TJ Studio, Coimbatore',
    year: '2024',
    client: 'Divya Nambiar',
    description: 'Regal bridal gaze, antique maang tikka, and exquisite craftsmanship preserved for generations.',
    tags: ['Bridal Portrait', 'Maang Tikka', 'Heirloom', 'Studio'],
    featured: false
  },
  {
    id: 'p12',
    title: 'Annapoorna Wedding Heartbeats',
    category: 'wedding',
    categoryLabel: 'Traditional & Royal Weddings',
    imageUrl: '/images/instagram/tj_insta_13.jpg',
    aspectRatio: 'portrait',
    location: 'Annapoorna Heritage Hall, Coimbatore',
    year: '2024',
    client: 'Arun & Kavitha',
    description: 'Every frame holds a heartbeat — genuine South Indian celebration packed with warmth and love.',
    tags: ['Coimbatore', 'Annapoorna', 'Heartbeats', 'Wedding'],
    featured: false
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'wedding-photography',
    title: 'Luxury Wedding Photography',
    category: 'wedding',
    tagline: 'Preserving the reverence, emotions, and majesty of your sacred day.',
    description: 'Every grand wedding possesses an innate poetry. Our master documentary approach weaves unobtrusive candid emotion with regal, editorial portraits designed to endure for generations.',
    deliverables: [
      'Comprehensive Multi-Day or Full-Day Master Coverage',
      'Dual Master Photographers + Dedicated Aerial Drone Pilot',
      'Hand-retouched High Resolution Heirlooms (800+ Deliverables)',
      'Handcrafted Italian Leather Master Album (40 Spreads)',
      'Private Encrypted Cloud Gallery with Unlimited 4K Downloads',
      '48-Hour Signature Sneak Peek Preview (50 Curation Frames)'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=80',
    startingPrice: '$4,500',
    features: ['Custom Lighting Grid', 'Artisan Retouching', 'Film + Digital Dual Capture', 'Worldwide Travel Ready']
  },
  {
    id: 'pre-wedding-cinematics',
    title: 'Pre-Wedding & Destination Romance',
    category: 'pre-wedding',
    tagline: 'Cinematic destination love stories against the world’s most scenic wonders.',
    description: 'Escape to iconic destinations — the canals of Venice, cliffs of Big Sur, or lavender fields of Provence. We curate custom itineraries ensuring effortless chemistry and magazine-worthy imagery.',
    deliverables: [
      'Up to 8 Hours of Location Immersion & Styling Direction',
      'Multiple Couture Wardrobe Changes & Moodboards',
      'Drone Aerial Cinematic Stills & Landscape Framing',
      '200+ Master Color-Graded Stills in Fine Art Profile',
      'Deluxe Archival Linen Keepsake Box with 25 Fine-Art Matted Prints'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1600&q=80',
    startingPrice: '$2,800',
    features: ['Location Scouting & Permits', 'Professional Makeup/Styling Partner', 'Sunset & Blue Hour Sessions']
  },
  {
    id: 'fine-art-portraits',
    title: 'Fine-Art Editorial Portraits',
    category: 'portrait',
    tagline: 'Soulful studio and location portraits celebrating identity, grace, and authority.',
    description: 'Step into our Beverly Hills studio or bespoke location set. Using medium-format gear and master painterly lighting setups, we create portraits reminiscent of timeless European oil paintings.',
    deliverables: [
      '3-Hour Private Studio or Location Session',
      'Comprehensive Wardrobe & Creative Direction Consultation',
      'Master Retouching with Natural Skin Micro-Texture Preservation',
      '40 Exhibition-Grade High Resolution Digital Files',
      'One 24x36 Museum Giclée Canvas Print with Archival Certificate'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1600&q=80',
    startingPrice: '$1,600',
    features: ['Medium Format 100MP Sensor', 'Custom Broncolor Studio Strobes', 'Print Consultation']
  },
  {
    id: 'fashion-editorial',
    title: 'Fashion & Haute Couture Campaigns',
    category: 'fashion',
    tagline: 'Defining visual narratives for designers, luxury houses, and style publications.',
    description: 'We orchestrate runway lookbooks, editorial spreads, and brand billboards that command global attention. Our production team coordinates lighting, sets, model casting, and high-velocity digital workflow.',
    deliverables: [
      'Full-Day Studio or Location Production Crew',
      'Real-time Tethered Digital Tech Review for Art Directors',
      'Commercial Usage Licensing & Worldwide Distribution Rights',
      'Complete Color-Matched Deliverables in CMYK & RGB Color Profiles',
      'Behind-The-Scenes 4K Video Vignettes for Social Launch'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80',
    startingPrice: '$5,200',
    features: ['Tethered Capture Station', 'Full Crew Coordination', 'Commercial Image Rights']
  },
  {
    id: 'luxury-events',
    title: 'High-Profile Events & Galas',
    category: 'event',
    tagline: 'Discreet, polished documentation of prestigious galas and elite gatherings.',
    description: 'Capturing VIP attendees, atmospheric architectural grandeur, and pivotal onstage speeches without interrupting the flow of your most discerning guests.',
    deliverables: [
      'Discreet Multi-Photographer Coverage',
      'Same-Night Press & Media Wire Express Edits (Within 2 Hours)',
      'Step-and-Repeat VIP Red Carpet Precision Lighting',
      'Full Archival Gallery with Instant QR Code Guest Access',
      'Curated Executive Summary Presentation Book'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1600&q=80',
    startingPrice: '$3,200',
    features: ['Low-Light Specialists', 'Press Deliverables', 'Discreet Etiquette Protocol']
  },
  {
    id: 'commercial-product',
    title: 'Commercial, Product & Architecture',
    category: 'commercial',
    tagline: 'Precision imagery for luxury timepieces, spirits, and flagship architectural spaces.',
    description: 'Flawless focus stacking, controlled reflections, and chromatic balance designed to elevate product perceived value and brand prestige on print catalogues and global digital campaigns.',
    deliverables: [
      'Focus-Stacked High-Definition Composite Imagery',
      'Clean Alpha Clipping Paths & Transparent Background Exports',
      '3D-Grade Surface Polish and Micro-Dust Cleaning Retouching',
      'Unrestricted Global Commercial Copyright Transfer',
      'Multiple Crop Ratios for Omni-Channel E-Commerce & Billboard'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1600&q=80',
    startingPrice: '$2,500',
    features: ['Macro Specialist Optics', 'Focus Stacking Technique', 'Worldwide Perpetual Rights']
  }
];

export const PACKAGES_DATA: PackageTier[] = [
  {
    id: 'silver',
    name: 'Silver Heritage',
    badge: 'Essential Elegance',
    tagline: 'Ideal for intimate nuptials, boutique elopements & select portrait milestones.',
    price: '$2,900',
    originalPrice: '$3,400',
    duration: '6 Hours Consecutive Coverage',
    photographers: '1 Principal Master Photographer',
    editedPhotos: '350+ Signature Color-Graded Stills',
    turnaroundTime: '3-4 Weeks Final Delivery',
    isPopular: false,
    idealFor: 'Intimate Ceremonies, Receptions & Elopements',
    includes: [
      'Comprehensive 6 Hours of On-Location Coverage',
      'One Lead Master Photographer with Dual Dual-Slot Cameras',
      '350+ High-Resolution, Watermark-Free Heirlooms',
      'Private Encrypted Online Gallery with 5-Year Hosting',
      'Full Digital Print Release Rights (Personal Use)',
      'Signature 48-Hour Highlight Preview (25 Curated Frames)',
      'Pre-Event Timeline & Lighting Consultation'
    ]
  },
  {
    id: 'gold',
    name: 'Gold Opulence',
    badge: 'Most Revered',
    tagline: 'The gold standard in luxury wedding and event visual storytelling.',
    price: '$4,800',
    originalPrice: '$5,600',
    duration: '10 Hours Comprehensive Coverage',
    photographers: '2 Master Photographers + Drone Cinematographer',
    editedPhotos: '650+ Master Hand-Retouched Stills',
    turnaroundTime: '2-3 Weeks Final Delivery',
    isPopular: true,
    idealFor: 'Full-Scale Grand Weddings & Gala Evenings',
    includes: [
      '10 Hours of Uninterrupted Multi-Angle Coverage',
      'Primary Creative Director + Associate Lead Photographer',
      'FAA-Licensed Drone Aerial Stills (Weather & Venue Permitted)',
      'Complimentary 2-Hour Golden Hour Pre-Wedding Session',
      '650+ Meticulously Retouched Images in Signature Palette',
      'Handmade 12x12 Italian Linen Heirloom Album (30 Spreads)',
      'Two Matching 8x8 Parent Companion Albums',
      'Encrypted Cloud Gallery with Unlimited High-Res Downloads',
      'Express 48-Hour Preview Suite (50 Curated Stills)'
    ]
  },
  {
    id: 'platinum',
    name: 'Platinum Sovereign',
    badge: 'The Royal Bespoke',
    tagline: 'An all-inclusive visual empire capturing multi-day celebrations worldwide.',
    price: '$8,500',
    originalPrice: '$10,200',
    duration: 'Multi-Day / Unlimited Hours Coverage',
    photographers: '3 Master Photographers + Aerial + Digital Retoucher',
    editedPhotos: '1,100+ Gallery Masterworks',
    turnaroundTime: '10-Day Priority Expedited Delivery',
    isPopular: false,
    idealFor: 'Destination Multi-Day Celebrations & Royal Weddings',
    includes: [
      'Full Multi-Day Coverage: Welcome Dinner, Wedding Day & Farewell Brunch',
      'Entire Master Ensemble: Lead Director, 2 Photographers, Drone Pilot & On-Site Retoucher',
      'Destination Travel Fees Included Worldwide',
      'Complimentary Fine-Art Sunset Engagement Session (Any Global City)',
      '1,100+ Museum-Grade Finished Stills with Advanced Beauty Retouching',
      'Grand 14x14 Bespoke Italian Full-Grain Leather Master Album (50 Spreads)',
      'Four Custom Hardcover Parent Albums + 10 Fine Art Matted Prints',
      'Personalized Wooden Keepsake Box with Engraved 24K Gold USB Drive',
      'Same-Day Evening Slideshow Preview for Gala Reception'
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Lady Genevieve & Lord Alistair Vance',
    roleOrEvent: 'Grand Wedding at Villa d’Este, Lake Como',
    date: 'September 2024',
    rating: 5,
    quote: 'STORIES BY TJ did not just photograph our wedding — they immortalized our emotions into timeless Renaissance works of art. Looking through our Italian leather album brought us and our families to tears. Every frame feels effortless, regal, and deeply personal.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    weddingLocation: 'Lake Como, Italy',
    photoUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 't2',
    clientName: 'Sophia Chen-Rothschild & Marcus Rothschild',
    roleOrEvent: 'Château de Chantilly Nuptials',
    date: 'June 2024',
    rating: 5,
    quote: 'From our first consultation in their Beverly Hills suite to the final delivery in Paris, the level of professionalism and artistic finesse was peerless. They handled our 400-guest gala with supreme discretion while capturing the most intimate glances.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    weddingLocation: 'Chantilly, France',
    photoUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 't3',
    clientName: 'Alexander & Elena Montgomery',
    roleOrEvent: 'Tuscan Estate Multi-Day Celebration',
    date: 'August 2024',
    rating: 5,
    quote: 'The team’s mastery over natural light and composition is unmatched. We booked the Platinum Sovereign package and having the on-site retoucher produce a live preview at our dinner stunned all our international guests. Simply phenomenal.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    weddingLocation: 'Val d’Orcia, Tuscany',
    photoUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 't4',
    clientName: 'Valerie K. Moreau',
    roleOrEvent: 'Creative Director, Moreau Paris Haute Joaillerie',
    date: 'November 2024',
    rating: 5,
    quote: 'Capturing diamond jewelry and high-complication watches requires an almost surgical command of light and reflection. Stories by TJ delivered campaign visuals that helped our holiday collection sell out in 72 hours. Our permanent studio partner.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    weddingLocation: 'Beverly Hills / Geneva',
    photoUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80'
  }
];

export const WEDDING_STORIES_DATA: WeddingStory[] = [
  {
    id: 'ws-1',
    slug: 'siddharth-and-ananya-coimbatore',
    couple: 'Siddharth & Ananya',
    title: 'Written in the Stars • Kongu Heritage Wedding in Coimbatore',
    date: 'November 8, 2024',
    location: 'Coimbatore, Tamil Nadu',
    coverImage: '/images/instagram/tj_insta_1.jpg',
    gallery: [
      '/images/instagram/tj_insta_1.jpg',
      '/images/instagram/tj_insta_2.jpg',
      '/images/instagram/tj_insta_9.jpg',
      '/images/instagram/tj_insta_10.jpg',
    ],
    synopsis: 'Adorned in bespoke pure Kanjeevaram silk drapes and white traditional veshti, Siddharth & Ananya exchanged sacred vows under floral garlands in Coimbatore, surrounded by warm familial blessings and golden hour radiance.',
    ceremonyDetails: ' 전통 Kongu Wedding • 35mm Master Film Grade • Candid Family Emotions • 600 Guests',
    quote: 'Stories by TJ captured our wedding not just as photos, but as pure poetry. Every laugh, prayer, and tear of happiness was documented with unforgettable warmth.',
    vibe: 'Pure South Indian Heritage, Kanjeevaram Silks, Candid Emotions'
  },
  {
    id: 'ws-2',
    slug: 'adithya-and-meenakshi-kerala-sunset',
    couple: 'Adithya & Meenakshi',
    title: 'Love Painted by Sunset • Backwater Nuptials & Romance',
    date: 'July 8, 2024',
    location: 'Kerala Scenic Backwaters',
    coverImage: '/images/instagram/tj_insta_3.jpg',
    gallery: [
      '/images/instagram/tj_insta_3.jpg',
      '/images/instagram/tj_insta_4.jpg',
      '/images/instagram/tj_insta_11.jpg',
      '/images/instagram/tj_insta_12.jpg',
    ],
    synopsis: 'Surrounded by tranquil palm trees and shimmering waters, Adithya and Meenakshi celebrated their intimate vows bathed in the amber glow of sunset, with floating water lanterns and soulful acoustic melodies.',
    ceremonyDetails: 'Sunset Mandapam • Golden Hour Aesthetics • Intimate Ceremony • 250 Guests',
    quote: 'We wanted organic intimacy rather than stiff poses. TJ understood our love and delivered heirloom frames that our families will cherish forever.',
    vibe: 'Sunset Romance, Kerala Waterways, Warm Ambient Film Tone'
  },
  {
    id: 'ws-3',
    slug: 'karthik-and-deepa-mandapam-grandeur',
    couple: 'Karthik & Deepa',
    title: 'Cultural Rites & Mangalyam Sutra • Temple Heritage Vows',
    date: 'November 20, 2024',
    location: 'Coimbatore Heritage Mandapam',
    coverImage: '/images/instagram/tj_insta_5.jpg',
    gallery: [
      '/images/instagram/tj_insta_5.jpg',
      '/images/instagram/tj_insta_6.jpg',
      '/images/instagram/tj_insta_7.jpg',
      '/images/instagram/tj_insta_8.jpg',
    ],
    synopsis: 'A celebration rooted in authentic Tamil culture, featuring ancient nadaswaram melodies, vibrant akshadhai blessings, handmade antique temple gold jewelry, and divine thali tying moments.',
    ceremonyDetails: 'Sacred Temple Mandap • Nadaswaram Symphony • 400 Family & Friends • Authentic Kongu Cuisine',
    quote: 'The bridal portraits and the exact second the Mangalyam was tied gave us chills. Stories by TJ are true masters of emotional visual storytelling.',
    vibe: 'Sacred Mandapam Glow, Temple Jewelry, Royal Kongu Tradition'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'TJ',
    role: 'Founder & Principal Visual Storyteller',
    experience: '14+ Years in Wedding & Fine-Art Cinematics',
    bio: 'Renowned for emotional documentary storytelling, natural sunlit portraits, and heartfelt candid intimacy. TJ has traveled across 22 countries capturing sacred vows and royal celebrations.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    specialty: ['Destination Weddings', 'Golden Hour Romances', 'Emotional Candids'],
    favoriteGear: 'Sony A1 & Leica M11 with 35mm & 85mm G-Master',
    instagram: '@storiesbytj'
  },
  {
    id: 'tm-2',
    name: 'Valentina Rossi-Morales',
    role: 'Senior Master Wedding Photographer',
    experience: '12 Years Capturing Destination Nuptials',
    bio: 'Former Vogue Italia photojournalist with an uncanny instinct for micro-expressions, tender glances, and the organic emotional pulse of celebratory gatherings.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    specialty: ['Emotional Candid Moments', 'Bridal Couture', 'Destination Scouting'],
    favoriteGear: 'Sony A1 with 50mm f/1.2 GM & 85mm f/1.4 GM',
    instagram: '@valentinarossi.lens'
  },
  {
    id: 'tm-3',
    name: 'Julian Thorne',
    role: 'Lead Commercial & Fashion Director',
    experience: '11 Years in High Fashion & Campaign Production',
    bio: 'Renowned for his razor-sharp editorial geometry and dramatic lighting mastery, Julian orchestrates our luxury commercial campaigns and high-profile fashion editorials.',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    specialty: ['Haute Couture', 'High-Speed Strobe Sync', 'Architectural Stills'],
    favoriteGear: 'Canon EOS R5C & Broncolor Para 222 Reflector',
    instagram: '@julianthorne.studio'
  },
  {
    id: 'tm-4',
    name: 'Seraphina Kovač',
    role: 'Master Retoucher & Color Science Specialist',
    experience: '9 Years in Fine Art Print & Color Grading',
    bio: 'Every image that departs Stories by TJ passes through our color-calibrated digital atelier, ensuring natural skin luminescence and archival museum permanence.',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    specialty: ['Frequency Separation', 'Archival Color Matching', 'Custom LUTs'],
    favoriteGear: 'EIZO ColorEdge 4K & Wacom Cintiq Pro 32',
    instagram: '@seraphina.retouch'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'bp-1',
    slug: 'golden-hour-lighting-secrets-for-luxury-weddings',
    title: 'The Alchemy of the Golden Hour: How We Sculpt Sunlight into Heirlooms',
    excerpt: 'Discover why the 35 minutes surrounding dusk yield the most intoxicating wedding portraits, and how to structure your timeline for effortless romance.',
    category: 'Masterclass & Tips',
    readTime: '6 min read',
    date: 'October 12, 2024',
    author: {
      name: 'Aurélien de Saint-Germain',
      role: 'Creative Director',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    tags: ['Golden Hour', 'Lighting Secrets', 'Wedding Timeline', 'Fine Art'],
    content: [
      'There is a brief, mystical window during each rotation of the Earth when the sun descends to twelve degrees above the horizon. The harshness of direct midday rays gives way to a honeyed, diffusion of atmospheric amber that wraps effortlessly around couture veils and silken trains.',
      'At Stories by TJ Studio, we never leave this sublime window to chance. During our pre-wedding site curation, we map the solar azimuth and topographic contours using geospatial light calculators.',
      'We advise couples to design a 45-minute pause between the sacred ceremony and the reception entrance. This becomes your sanctuary — away from the flurry of well-wishers, allowing you to breathe, connect, and let our lenses capture raw authentic adoration.',
      'Combine this with gentle backlighting and a wide-open f/1.2 aperture, and the background melts into an impressionist wash of gold, rendering your love story genuinely eternal.'
    ]
  },
  {
    id: 'bp-2',
    slug: 'curating-your-heirloom-wedding-album',
    title: 'Beyond the Digital Screen: The Indelible Magic of Handcrafted Italian Leather Albums',
    excerpt: 'In an ephemeral digital world where files vanish into hard drives, tangible fine-art albums serve as the tactile soul of your family legacy.',
    category: 'Heirlooms & Craft',
    readTime: '5 min read',
    date: 'September 28, 2024',
    author: {
      name: 'Seraphina Kovač',
      role: 'Color Science Specialist',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    tags: ['Heirloom Albums', 'Italian Leather', 'Archival Prints', 'Legacy'],
    content: [
      'Digital cloud storage is magnificent for sharing instant teasers with distant friends, but it cannot replicate the weighty, sensory gravity of unboxing a 14x14 full-grain leather heirloom.',
      'Each Stories by TJ album is hand-bound by master artisans using vegetable-tanned Italian calfskin, micro-stitched with bonded linen thread, and printed upon 100% cotton rag archival paper rated for 200+ years without fading.',
      'When you turn thick lay-flat spreads with your children and grandchildren decades from now, the textures, contrast, and emotions of your vows will radiate with the exact brilliance they held on day one.',
      'An album is not an expense — it is the inaugural heirloom of your dynasty.'
    ]
  },
  {
    id: 'bp-3',
    slug: 'destination-wedding-logistics-lake-como-to-paris',
    title: 'The Destination Nuptials Blueprint: Effortless Logistics Across Europe',
    excerpt: 'Essential advice for couples planning dream nuptials in Lake Como, the Amalfi Coast, Paris, or Santorini without logistical turbulence.',
    category: 'Destination Guides',
    readTime: '8 min read',
    date: 'August 19, 2024',
    author: {
      name: 'Valentina Rossi-Morales',
      role: 'Master Photographer',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    tags: ['Destination Wedding', 'Lake Como', 'Travel Guide', 'European Venues'],
    content: [
      'Planning a celebration across oceans is exhilarating, but Italian and French historic heritage villas require specific permits, noise curfews, and dock reservation logistics.',
      'We always recommend hiring a local destination planner fluent in both regional dialects and municipal regulations. In historic venues like Lake Como, water transfers are paramount — booking classic wooden motorboats like a Cantiere Ernesto Riva guarantees dramatic arrivals and effortless transit between hotels and reception lawns.',
      'Furthermore, schedule an intimate rehearsal or pre-wedding shoot 48 hours prior. This allows you to acclimatize to local time zones, unwind, and familiarize yourselves with our unobtrusive shooting style before the main gala commences.'
    ]
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Private Consultation',
    subtitle: 'Vision & Chemistry Alignment',
    imageUrl: '/images/instagram/tj_insta_10.jpg',
    description: 'We convene at our Coimbatore gallery or virtual video session to understand your family traditions, temple timings, muhurtham schedules, and bespoke styling preferences.'
  },
  {
    step: '02',
    title: 'Mandap & Light Scouting',
    subtitle: 'Lighting Maps & Temple Prep',
    imageUrl: '/images/instagram/tj_insta_3.jpg',
    description: 'We coordinate with your event decor team, analyze mandap lighting angles, and craft customized camera plans for every auspicious ceremony.'
  },
  {
    step: '03',
    title: 'The Sacred Nuptials',
    subtitle: 'Unobtrusive Master Direction',
    imageUrl: '/images/instagram/tj_insta_1.jpg',
    description: 'Our team captures your celebrations with fluid grace — guiding royal bridal portraits while letting genuine emotional moments and rituals unfold undisturbed.'
  },
  {
    step: '04',
    title: 'Artisan Heirloom Delivery',
    subtitle: 'Fine-Art Grading & Handcrafted Albums',
    imageUrl: '/images/instagram/tj_insta_6.jpg',
    description: 'Every frame is individually color-graded with our signature film warmth and preserved in bespoke flush-mount handcrafted albums.'
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: 'Camera',
    title: 'Professional Mastery',
    description: 'Over 16 years of international expertise with flagship medium-format sensors, dual backup protocols, and worldwide travel readiness.'
  },
  {
    icon: 'Sparkles',
    title: 'Creative Storytelling',
    description: 'We transcend standard snapshots to author visual poetry — blending cinematic photojournalism with timeless haute-couture fashion framing.'
  },
  {
    icon: 'Sliders',
    title: 'Premium Hand-Retouching',
    description: 'Every deliverable receives bespoke micro-texture skin retouching and custom analog-inspired color calibration. Never harsh batch presets.'
  },
  {
    icon: 'Gem',
    title: 'Personalized VIP Experience',
    description: 'Bespoke timelines, private concierge communication, Italian leather heirloom curation, and an experience crafted purely around your peace of mind.'
  }
];
