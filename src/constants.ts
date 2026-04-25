import { Destination, Review, BlogPost } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'santorini',
    name: 'Santorini',
    location: 'Cyclades, Greece',
    description: 'Experience the magic of deep blue waters and iconic white-washed architecture nested on volcanic cliffs.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=1200&h=800',
    price: 1299,
    rating: 4.9,
    tags: ['Luxury', 'Romantic', 'Beach']
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    location: 'Honshu, Japan',
    description: 'Immerse yourself in history with ancient temples, traditional tea houses, and serene zen gardens.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200&h=800',
    price: 1599,
    rating: 4.8,
    tags: ['Culture', 'History', 'Zen']
  },
  {
    id: 'amalfi',
    name: 'Amalfi Coast',
    location: 'Salerno, Italy',
    description: 'A dramatic coastline of turquoise waters and pastel-colored villages perched on rugged cliffs.',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200&h=800',
    price: 1899,
    rating: 4.9,
    tags: ['Coastal', 'Cuisine', 'Views']
  },
  {
    id: 'swiss-alps',
    name: 'Swiss Alps',
    location: 'Zermatt, Switzerland',
    description: 'Pristine mountain peaks, world-class skiing, and luxury alpine retreats for the ultimate winter escape.',
    image: 'https://images.unsplash.com/photo-1502901664849-ab284013494e?auto=format&fit=crop&q=80&w=1200&h=800',
    price: 2199,
    rating: 4.7,
    tags: ['Adventure', 'Luxury', 'Snow']
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    userName: 'Elena Rodriguez',
    userAvatar: 'https://i.pravatar.cc/150?u=elena',
    rating: 5,
    comment: 'The trip to Santorini was flawless. Every detail was curated with care. Wanderlust Excursions truly knows luxury.',
    date: '2024-03-15'
  },
  {
    id: '2',
    userName: 'Marcus Thorne',
    userAvatar: 'https://i.pravatar.cc/150?u=marcus',
    rating: 5,
    comment: 'Kyoto exceeded my expectations. The cultural depth and the personalized tours made it a life-changing experience.',
    date: '2024-02-28'
  },
  {
    id: '3',
    userName: 'Sophie Chen',
    userAvatar: 'https://i.pravatar.cc/150?u=sophie',
    rating: 4,
    comment: 'Exceptional service and stunning destinations. The booking process was incredibly smooth.',
    date: '2024-03-10'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of Slow Travel',
    excerpt: 'Why racing through cities is a thing of the past, and how to truly immerse yourself in local culture.',
    content: 'Slow travel is not just a trend; it is a philosophy. In this article, we explore the benefits of staying longer in one place...',
    author: 'Julian Vane',
    date: '2024-04-10',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800&h=500',
    category: 'Travel Tips'
  },
  {
    id: '2',
    title: 'Hidden Gems of the Mediterranean',
    excerpt: 'Beyond the crowds of Santorini and Mykonos lie untouched islands waiting to be discovered.',
    content: 'The Mediterranean holds secrets that most tourists never see. Join us as we sail to the lesser-known islands of the Dodecanese...',
    author: 'Clara Monté',
    date: '2024-03-25',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=800&h=500',
    category: 'Destinations'
  }
];
